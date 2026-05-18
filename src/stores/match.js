// src/stores/match.js
import { defineStore } from "pinia";
import { ref } from "vue";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

export const useMatchStore = defineStore("match", () => {
  const mode = ref("friends");
  const matchedUser = ref(null);
  const activityLog = ref([]);

  // Log activity to Firestore
  async function addLog(type, text) {
    const logEntry = {
      type,
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      timestamp: Date.now(),
    };
    activityLog.value.unshift(logEntry);
    await addDoc(collection(db, "activityLog"), logEntry);
  }

  // Fetch past activity logs
  async function fetchLogs() {
    const snap = await getDocs(collection(db, "activityLog"));
    activityLog.value = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => b.timestamp - a.timestamp);
  }

  function clearMatch() {
    matchedUser.value = null;
  }

  return { mode, matchedUser, activityLog, addLog, fetchLogs, clearMatch };
});
