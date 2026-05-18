<template>
  <div class="app-shell" :data-mode="match.mode">
    <AppTopbar
      :user="auth.currentUser"
      route="matches"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div
      v-if="auth.currentUser?.blocked"
      class="page"
      style="padding-bottom: 0"
    >
      <div class="blocked-banner">
        <div class="blocked-banner-icon">🚫</div>
        <div class="blocked-banner-text">
          <strong>Ваш акаунт обмежено.</strong><br />
          Причина:
          {{ auth.currentUser.blockReason || "Неприйнятна поведінка" }}.
          Зверніться до підтримки.
        </div>
      </div>
    </div>

    <div class="page">
      <ChatModal
        v-if="chatOpen"
        :target="match.matchedUser"
        :messages="chatMsgs"
        subtitle="Ваша пара"
        placeholder="Напишіть повідомлення…"
        :auto-reply="true"
        @close="chatOpen = false"
        @send="(m) => chatMsgs.push(m)"
      />

      <RejectModal
        v-if="rejectOpen"
        title="Відхилити цю пару?"
        subtitle="Дайте знати чому, щоб ми могли знайти кращий варіант."
        :reasons="rejectReasons"
        note-label="Додати примітку (необов'язково)"
        note-placeholder="Будь-який додатковий контекст для метчмейкера…"
        confirm-label="Відхилити"
        @confirm="confirmReject"
        @cancel="rejectOpen = false"
      />

      <template v-if="match.matchedUser && !rejected">
        <div class="match-reveal">
          <div
            style="
              font-size: 11px;
              font-weight: 700;
              color: var(--ac);
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 14px;
            "
          >
            ✨ Ми найшли ваше пітятко!
          </div>
          <div class="avatar">{{ match.matchedUser.avatar }}</div>
          <div class="match-name">{{ match.matchedUser.name }}</div>
          <div
            style="color: var(--text2); font-size: 13px; margin-bottom: 10px"
          >
            {{ match.matchedUser.faculty }} · {{ match.matchedUser.year }}
          </div>
          <div class="tags">
            <span
              class="tag"
              v-for="t in match.matchedUser.interests"
              :key="t"
              >{{ t }}</span
            >
          </div>
          <div class="compat-labels">
            <span>Сумісність</span>
            <span style="color: var(--ac)">{{ 100 }}%</span>
          </div>
          <div class="compat-bar">
            <div
              class="compat-fill"
              :style="{ width: match.matchedUser.compat + '%' }"
            ></div>
          </div>
          <p style="margin-top: 10px; font-style: italic">
            "{{ match.matchedUser.bio }}"
          </p>
        </div>

        <div class="card">
          <h3>Що б ви хотіли зробити?</h3>
          <div class="flex gap12 mt16" style="flex-wrap: wrap">
            <button
              class="btn btn-primary"
              style="flex: 1; min-width: 140px"
              @click="openChat"
            >
              💬 Відкрити чат
            </button>
            <button
              class="btn btn-ghost"
              style="flex: 1; min-width: 140px"
              @click="showToast('👋 Привітання надіслано!')"
            >
              Помахати 👋
            </button>
            <button class="btn btn-danger btn-full" @click="rejectOpen = true">
              ✕ Відхилити цю пару
            </button>
          </div>
        </div>
      </template>

      <div v-else-if="rejected" class="card tcenter">
        <div style="font-size: 42px; margin-bottom: 14px">💔</div>
        <h2>Пару відхилено</h2>
        <p>
          Ми врахували ваш відгук і знайдемо кращий варіант. Загляньте згодом!
        </p>
        <button class="btn btn-primary mt16" @click="goBackToWaiting">
          Повернутися до очікування
        </button>
      </div>

      <div v-else class="card tcenter">
        <div style="font-size: 42px; margin-bottom: 14px">⏳</div>
        <h2>Пари ще немає</h2>
        <p>Ваш профіль у пулі. Метчмейкер незабаром розгляне його.</p>
        <button class="btn btn-primary mt16" @click="router.push('/waiting')">
          Кімната очікування
        </button>
        <button
          class="btn btn-secondary btn-full"
          style="margin-top: 10px"
          @click="match.assignDemoMatch()"
        >
          Демо: дайте мені пару!
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import { useToast } from "../composables/useToast";
  import AppTopbar from "../components/AppTopbar.vue";
  import ChatModal from "../components/ChatModal.vue";
  import RejectModal from "../components/RejectModal.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  const chatOpen = ref(false);
  const chatMsgs = ref([
    {
      from: "them",
      text: "Привіт! Непопулярна думка: Магічна битва - це повний крінж. Згодна чи ні? Якщо так, то давай дружити  ",
      time: "15:00",
      type: "normal",
    },
  ]);
  function openChat() {
    chatOpen.value = true;
  }

  const rejectOpen = ref(false);
  const rejected = ref(false);
  const rejectReasons = [
    "Не сумісні за інтересами",
    "Інший стиль життя / графік",
    "Віддаю перевагу комусь з іншої сфери",
    "Здається, це не те, що треба",
    "Просто не мій тип",
  ];

  function confirmReject({ reason, note }) {
    match.addLog(
      "reject",
      `${auth.currentUser?.name} відхилив(-ла) пару: ${reason}`,
    );
    rejected.value = true;
    rejectOpen.value = false;
    showToast("Пару відхилено. Ми знайдемо кращий варіант!");
  }

  function goBackToWaiting() {
    rejected.value = false;
    match.clearMatch();
    router.push("/waiting");
  }

  function logout() {
    auth.logout();
    router.push("/");
  }
</script>
