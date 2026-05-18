<template>
  <div class="app-shell" :data-mode="match.mode">
    <AppTopbar
      :user="auth.currentUser"
      route="mode-select"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div class="page">
      <div class="hero">
        <div class="hero-em">👋</div>
        <h1>Привіт, {{ firstName }}!</h1>
        <p>Що ви шукаєте в університеті?</p>
      </div>
      <div class="card">
        <h2>Оберіть свій шлях</h2>
        <p>
          Це змінить усю атмосферу додатку — кольори, запитання, підбір пар.
        </p>
        <div class="mode-grid">
          <div
            class="mode-card"
            :class="{ sel: match.mode === 'friends' }"
            @click="match.mode = 'friends'"
          >
            <div class="micon">🤝</div>
            <h3>Друзі</h3>
            <p style="margin: 0; font-size: 12px">
              Партнери для навчання, компанія для відпочинку та пригод
            </p>
          </div>
          <div
            class="mode-card"
            :class="{ sel: match.mode === 'romance' }"
            @click="match.mode = 'romance'"
          >
            <div class="micon">💕</div>
            <h3>Романтика</h3>
            <p style="margin: 0; font-size: 12px">
              Знайдіть особливу людину, щоб ділитися життєвими моментами
            </p>
          </div>
        </div>
        <button
          class="btn btn-primary btn-full"
          :disabled="!match.mode"
          @click="router.push('/survey')"
        >
          Продовжити → Заповнити анкету
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import AppTopbar from "../components/AppTopbar.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();

  const firstName = computed(
    () => auth.currentUser?.name?.split(" ")?.[0] ?? "",
  );

  function logout() {
    auth.logout();
    router.push("/");
  }
</script>
