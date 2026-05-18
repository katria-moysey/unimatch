<template>
  <div class="login-screen" :class="'login-bg-' + role">
    <div class="login-box">
      <div class="back-link" @click="goBack">← Назад</div>

      <div class="login-role-badge" :class="'badge-' + role">
        <span>{{ roleEmoji }}</span> {{ roleLabel }}
      </div>
      <div class="login-title">{{ title }}</div>
      <div class="login-sub">{{ subtitle }}</div>

      <div class="login-tabs" v-if="role === 'user'">
        <button
          class="login-tab"
          :class="{ active: tab === 'in' }"
          @click="tab = 'in'"
        >
          Увійти
        </button>
        <button
          class="login-tab"
          :class="{ active: tab === 'reg' }"
          @click="tab = 'reg'"
        >
          Реєстрація
        </button>
      </div>

      <template v-if="tab === 'in' || role !== 'user'">
        <div class="fg">
          <label>Ел. пошта</label>
          <input
            v-model="lf.email"
            type="email"
            :placeholder="
              role === 'admin' ? 'admin@uni.edu' : 'you@university.edu'
            "
          />
        </div>
        <div class="fg">
          <label>Пароль</label>
          <input v-model="lf.password" type="password" placeholder="••••••••" />
        </div>
        <button class="btn btn-primary btn-full" @click="doLogin">
          Увійти →
        </button>
      </template>

      <template v-if="tab === 'reg' && role === 'user'">
        <div class="fg">
          <label>Повне ім'я</label>
          <input v-model="rf.name" placeholder="Ваше ім'я" />
        </div>
        <div class="fg">
          <label>Ел. пошта</label>
          <input
            v-model="rf.email"
            type="email"
            placeholder="you@university.edu"
          />
        </div>
        <div class="fg">
          <label>Пароль</label>
          <input
            v-model="rf.password"
            type="password"
            placeholder="Мін. 6 символів"
          />
        </div>
        <div class="fg">
          <label>Факультет</label>
          <select v-model="rf.faculty">
            <option value="">Оберіть факультет</option>
            <option v-for="f in faculties" :key="f">{{ f }}</option>
          </select>
        </div>
        <div class="fg">
          <label>Курс</label>
          <select v-model="rf.year">
            <option value="">Оберіть курс</option>
            <option v-for="y in years" :key="y">{{ y }}</option>
          </select>
        </div>
        <button class="btn btn-primary btn-full" @click="doRegister">
          Створити акаунт →
        </button>
      </template>

      <div style="display: flex; align-items: center; margin: 20px 0">
        <div style="flex: 1; height: 1px; background: var(--border2)"></div>
        <span
          style="
            padding: 0 10px;
            font-size: 12px;
            color: var(--text3);
            font-weight: 700;
            text-transform: uppercase;
          "
          >Або</span
        >
        <div style="flex: 1; height: 1px; background: var(--border2)"></div>
      </div>

      <button
        class="btn btn-ghost btn-full"
        @click="doGoogleLogin"
        style="
          display: flex;
          justify-content: center;
          gap: 10px;
          border: 2px solid var(--border2);
        "
      >
        <svg style="width: 18px; height: 18px" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Увійти через Google
      </button>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, reactive } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import { useToast } from "../composables/useToast";

  const route = useRoute();
  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  const role = computed(() => route.params.role);
  const tab = ref("reg");

  const lf = reactive({ email: "", password: "" });
  const rf = reactive({
    name: "",
    email: "",
    password: "",
    faculty: "",
    year: "",
  });

  const faculties = [
    "Інженерія",
    "Науки",
    "Мистецтво та гуманітарні науки",
    "Бізнес",
    "Медицина",
    "Право",
  ];
  const years = [
    "1-й курс",
    "2-й курс",
    "3-й курс",
    "4-й курс",
    "Магістратура",
    "Аспірантура",
  ];

  const roleEmoji = computed(
    () => ({ user: "🎓", matchmaker: "🔮", admin: "🛡️" })[role.value],
  );
  const roleLabel = computed(
    () =>
      ({
        user: "Портал студента",
        matchmaker: "Портал метчмейкера",
        admin: "Портал адміністратора",
      })[role.value],
  );

  const title = computed(() => {
    if (role.value === "user") {
      return tab.value === "reg" ? "Ласкаво просимо" : "З поверненням";
    }
    return {
      matchmaker: "Вхід для метчмейкера",
      admin: "Доступ адміністратора",
    }[role.value];
  });

  const subtitle = computed(() => {
    if (role.value === "user") {
      return tab.value === "reg"
        ? "Створіть акаунт, щоб знайти своє пітятко 🐥"
        : "Увійдіть, щоб знайти своє пітятко 🐥";
    }
    return {
      matchmaker: "Створюйте зв'язки для студентів",
      admin: "Керуйте платформою та користувачами",
    }[role.value];
  });

  function goBack() {
    if (role.value === "user") router.push("/");
    else router.push("/admin-choose");
  }

  async function doLogin() {
    const res = await auth.login(lf.email, lf.password, role.value);
    if (!res.ok) {
      showToast(res.error);
      return;
    }

    match.mode = res.user.mode || "friends";
    showToast(`Вітаємо, ${res.user.name.split(" ")[0]}! 👋`);

    const dest = {
      admin: "/admin",
      matchmaker: "/matchmaker",
      user: "/mode-select",
    };
    router.push(dest[res.user.role]);
  }

  async function doRegister() {
    if (!rf.name || !rf.email || !rf.password || !rf.faculty || !rf.year) {
      showToast("⚠️ Будь ласка, заповніть усі поля");
      return;
    }
    const res = await auth.register(rf);
    if (!res.ok) {
      showToast(res.error);
      return;
    }

    match.mode = "friends";
    showToast("Акаунт створено! Вітаємо 🎉");
    router.push("/mode-select");
  }

  async function doGoogleLogin() {
    const res = await auth.loginWithGoogle(role.value);
    if (!res.ok) {
      showToast(res.error);
      return;
    }

    match.mode = res.user.mode || "friends";
    showToast(`Вітаємо, ${res.user.name.split(" ")[0]}! 👋`);

    const dest = {
      admin: "/admin",
      matchmaker: "/matchmaker",
      user: "/mode-select",
    };
    router.push(dest[res.user.role]);
  }
</script>
