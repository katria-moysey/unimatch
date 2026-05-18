// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

// ── Views ─────────────────────────────────────────────────────────────────
import LandingView from "../views/LandingView.vue";
import AdminChooseView from "../views/AdminChooseView.vue";
import LoginView from "../views/LoginView.vue";
import MMApplyView from "../views/MMApplyView.vue";
import ModeSelectView from "../views/ModeSelectView.vue";
import SurveyView from "../views/SurveyView.vue";
import WaitingView from "../views/WaitingView.vue";
import MatchesView from "../views/MatchesView.vue";
import MatchmakerView from "../views/MatchmakerView.vue";
import AdminView from "../views/admin/AdminView.vue";

const routes = [
  // ── Public ──────────────────────────────────────────────────────────────
  { path: "/", name: "landing", component: LandingView },
  { path: "/admin-choose", name: "admin-choose", component: AdminChooseView },
  { path: "/login/:role", name: "login", component: LoginView },
  { path: "/mm-apply", name: "mm-apply", component: MMApplyView },

  // ── Student (role: user) ─────────────────────────────────────────────────
  {
    path: "/mode-select",
    name: "mode-select",
    component: ModeSelectView,
    meta: { requiresAuth: true, role: "user" },
  },
  {
    path: "/survey",
    name: "survey",
    component: SurveyView,
    meta: { requiresAuth: true, role: "user" },
  },
  {
    path: "/waiting",
    name: "waiting",
    component: WaitingView,
    meta: { requiresAuth: true, role: "user" },
  },
  {
    path: "/matches",
    name: "matches",
    component: MatchesView,
    meta: { requiresAuth: true, role: "user" },
  },

  // ── Matchmaker ───────────────────────────────────────────────────────────
  {
    path: "/matchmaker",
    name: "matchmaker",
    component: MatchmakerView,
    meta: { requiresAuth: true, role: "matchmaker" },
  },

  // ── Admin ─────────────────────────────────────────────────────────────────
  {
    path: "/admin",
    name: "admin",
    component: AdminView,
    meta: { requiresAuth: true, role: "admin" },
  },
];

const router = createRouter({
  // Using HTML5 History mode to remove the /#/ from the URL
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

// ── Navigation guard ──────────────────────────────────────────────────────
router.beforeEach((to) => {
  const auth = useAuthStore();
  const user = auth.currentUser;

  if (to.meta.requiresAuth) {
    // Not logged in → send to landing
    if (!user) return { name: "landing" };
    // Wrong role → send to their correct home
    if (to.meta.role && user.role !== to.meta.role) {
      if (user.role === "admin") return { name: "admin" };
      if (user.role === "matchmaker") return { name: "matchmaker" };
      return { name: "mode-select" };
    }
  }
});

export default router;
