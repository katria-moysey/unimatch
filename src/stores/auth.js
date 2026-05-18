// src/stores/auth.js
import { defineStore } from "pinia";
import { ref } from "vue";
import { db, auth as firebaseAuth, googleProvider } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { signInWithPopup } from "firebase/auth";

export const useAuthStore = defineStore("auth", () => {
  const currentUser = ref(null);
  const DB = ref([]);
  const mmApplications = ref([]);

  async function fetchAllUsers() {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      DB.value = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("Помилка завантаження користувачів:", error);
    }
  }
  async function login(email, password, role) {
    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", email),
        where("password", "==", password),
      );
      const snap = await getDocs(q);

      if (snap.empty) {
        return { ok: false, error: "❌ Невірні дані для входу" };
      }

      const u = { id: snap.docs[0].id, ...snap.docs[0].data() };

      if (u.role !== role) {
        return {
          ok: false,
          error: `❌ Використовуйте портал для ролі: ${u.role}`,
        };
      }
      if (u.blocked) {
        return { ok: false, error: "❌ Ваш акаунт заблоковано модерацією" };
      }

      currentUser.value = u;
      return { ok: true, user: u };
    } catch (error) {
      console.error("Помилка авторизації:", error);
      return { ok: false, error: "❌ Сталася помилка під час входу" };
    }
  }
  async function register({ name, email, password, faculty, year }) {
    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      const existing = await getDocs(q);

      if (!existing.empty) {
        return { ok: false, error: "❌ Ця ел. пошта вже зареєстрована" };
      }

      const newUser = {
        name,
        email,
        password,
        role: "user",
        faculty,
        year,
        status: "waiting",
        mode: "friends",
        blocked: false,
        blockReason: "",
        avatar: "🎓",
        interests: ["Спорт", "Музика"],
        rejections: [],
        mbti: "",
      };

      const docRef = await addDoc(collection(db, "users"), newUser);
      const userWithId = { id: docRef.id, ...newUser };

      currentUser.value = userWithId;
      return { ok: true, user: userWithId };
    } catch (error) {
      console.error("Помилка реєстрації:", error);
      return { ok: false, error: "❌ Не вдалося створити акаунт" };
    }
  }

  async function loginWithGoogle(role) {
    try {
      const result = await signInWithPopup(firebaseAuth, googleProvider);
      const googleUser = result.user;

      const userRef = doc(db, "users", googleUser.uid);
      const userSnap = await getDoc(userRef);

      let userData;

      if (userSnap.exists()) {
        userData = { id: userSnap.id, ...userSnap.data() };

        if (userData.role !== role) {
          return {
            ok: false,
            error: `❌ Використовуйте портал для ролі: ${userData.role}`,
          };
        }
        if (userData.blocked) {
          return { ok: false, error: "❌ Ваш акаунт заблоковано модерацією" };
        }
      } else {
        userData = {
          name: googleUser.displayName || "Новий користувач",
          email: googleUser.email,
          role: role,
          faculty: "Не вказано",
          year: "Не вказано",
          status: "waiting",
          mode: "friends",
          blocked: false,
          blockReason: "",
          avatar: "🎓",
          interests: [],
          rejections: [],
          mbti: "",
        };
        await setDoc(userRef, userData);
        userData.id = googleUser.uid;
      }

      currentUser.value = userData;
      return { ok: true, user: userData };
    } catch (error) {
      console.error("Помилка входу через Google:", error);
      return { ok: false, error: "❌ Не вдалося авторизуватися через Google" };
    }
  }

  function logout() {
    currentUser.value = null;
    firebaseAuth.signOut();
  }

  function applyMatchmaker(form) {
    const newApp = { id: Date.now(), ...form, status: "pending" };
    mmApplications.value.push(newApp);
    return newApp;
  }

  async function approveMMApp(app) {
    try {
      app.status = "approved";
      const newMM = {
        name: app.name,
        email: app.email,
        password: "match123",
        role: "matchmaker",
        suspended: false,
        suspendReason: "",
        matched: 0,
        declined: 0,
      };
      const docRef = await addDoc(collection(db, "users"), newMM);
      return { id: docRef.id, ...newMM };
    } catch (error) {
      console.error("Помилка схвалення заявки:", error);
    }
  }

  function rejectMMApp(app) {
    app.status = "rejected";
  }

  async function blockUser(user, reason) {
    try {
      user.blocked = true;
      user.blockReason = reason;
      if (currentUser.value?.id === user.id) currentUser.value.blocked = true;
      await updateDoc(doc(db, "users", user.id), {
        blocked: true,
        blockReason: reason,
      });
    } catch (error) {
      console.error("Помилка блокування користувача:", error);
    }
  }

  async function unblockUser(user) {
    try {
      user.blocked = false;
      user.blockReason = "";
      if (currentUser.value?.id === user.id) currentUser.value.blocked = false;
      await updateDoc(doc(db, "users", user.id), {
        blocked: false,
        blockReason: "",
      });
    } catch (error) {
      console.error("Помилка розблокування користувача:", error);
    }
  }
  async function suspendMM(mm, reason) {
    try {
      mm.suspended = true;
      mm.suspendReason = reason;
      await updateDoc(doc(db, "users", mm.id), {
        suspended: true,
        suspendReason: reason,
      });
      if (currentUser.value?.id === mm.id) {
        currentUser.value.suspended = true;
        currentUser.value.suspendReason = reason;
      }
    } catch (error) {
      console.error("Помилка відсторонення метчмейкера:", error);
    }
  }

  async function reinstateMM(mm) {
    try {
      mm.suspended = false;
      mm.suspendReason = "";
      await updateDoc(doc(db, "users", mm.id), {
        suspended: false,
        suspendReason: "",
      });
      if (currentUser.value?.id === mm.id) {
        currentUser.value.suspended = false;
        currentUser.value.suspendReason = "";
      }
    } catch (error) {
      console.error("Помилка відновлення прав метчмейкера:", error);
    }
  }

  return {
    DB,
    mmApplications,
    currentUser,
    fetchAllUsers,
    login,
    register,
    loginWithGoogle,
    logout,
    applyMatchmaker,
    approveMMApp,
    rejectMMApp,
    blockUser,
    unblockUser,
    suspendMM,
    reinstateMM,
  };
});
