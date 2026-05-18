<template>
  <div class="app-shell" :data-mode="match.mode">
    <AppTopbar
      :user="auth.currentUser"
      route="survey"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div class="page">
      <div class="hero">
        <div class="hero-em">{{ match.mode === "romance" ? "💕" : "🤝" }}</div>
        <h1>Розкажіть про себе</h1>
        <p>Чесні відповіді = кращі збіги.</p>
      </div>
      <div class="card">
        <div class="step-ind">Крок {{ step + 1 }} з {{ questions.length }}</div>
        <div class="prog-bar">
          <div
            class="prog-fill"
            :style="{ width: ((step + 1) / questions.length) * 100 + '%' }"
          ></div>
        </div>

        <div :key="step">
          <h3>{{ questions[step].q }}</h3>
          <p>{{ questions[step].hint }}</p>

          <div v-if="questions[step].type === 'choice'" class="opt-grid">
            <button
              v-for="o in questions[step].opts"
              :key="o"
              class="opt-btn"
              :class="{ sel: answers[step] === o }"
              @click="selectChoice(step, o)"
            >
              {{ o }}
            </button>
          </div>

          <div v-if="questions[step].type === 'multi'" class="opt-grid">
            <button
              v-for="o in questions[step].opts"
              :key="o"
              class="opt-btn"
              :class="{ sel: (answers[step] || []).includes(o) }"
              @click="toggleMulti(step, o)"
            >
              {{ o }}
            </button>
          </div>

          <div v-if="questions[step].type === 'rating'" class="rating-row">
            <button
              v-for="n in 5"
              :key="n"
              class="rb"
              :class="{ sel: answers[step] === n }"
              @click="selectRating(step, n)"
            >
              {{ n }}
            </button>
            <span
              style="
                font-size: 12px;
                color: var(--text2);
                align-self: center;
                margin-left: 8px;
              "
              >{{ questions[step].scale }}</span
            >
          </div>

          <div v-if="questions[step].type === 'text'" style="margin-top: 10px">
            <input
              type="text"
              v-model="answers[step]"
              :placeholder="questions[step].ph"
            />
          </div>
        </div>

        <div class="snav">
          <button class="btn btn-ghost" :disabled="step === 0" @click="step--">
            ← Назад
          </button>
          <button
            class="btn btn-primary"
            :disabled="!isAnswered"
            @click="goNext"
          >
            {{ step < questions.length - 1 ? "Далі →" : "Надіслати ✓" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, reactive } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import { useToast } from "../composables/useToast";
  import AppTopbar from "../components/AppTopbar.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  const step = ref(0);
  const answers = reactive({});

  const questions = [
    {
      q: "Як би ви себе описали?",
      hint: "Оберіть найбільш підходящий варіант",
      type: "choice",
      opts: ["Інтроверт", "Екстраверт", "Амбіверт", "Залежить від настрою"],
    },
    {
      q: "Основні інтереси?",
      hint: "Оберіть усі відповідні",
      type: "multi",
      opts: [
        "Спорт",
        "Музика",
        "Ігри",
        "Мистецтво",
        "Програмування",
        "Кулінарія",
        "Подорожі",
        "Читання",
      ],
    },
    {
      q: "Ідеальний вільний час?",
      hint: "",
      type: "choice",
      opts: [
        "Надворі",
        "Вдома/у приміщенні",
        "Соціальні заходи",
        "Дослідження міста",
      ],
    },
    {
      q: "Наскільки ви зосереджені на навчанні?",
      hint: "",
      type: "rating",
      scale: "1 низько → 5 високо",
    },
    {
      q: "Звички до навчання?",
      hint: "",
      type: "choice",
      opts: ["Рання пташка", "Сова", "Гнучкий графік", "Вчу в останній момент"],
    },
    {
      q: "Біографія одним реченням",
      hint: "Відображатиметься у вашому профілі",
      type: "text",
      ph: "напр., Люблю каву та машинне навчання...",
    },
  ];

  const isAnswered = computed(() => {
    const ans = answers[step.value];
    const q = questions[step.value];
    if (ans === undefined || ans === null) return false;
    if (q.type === "multi") return Array.isArray(ans) && ans.length > 0;
    if (q.type === "text")
      return typeof ans === "string" && ans.trim().length > 0;
    return true;
  });

  function selectChoice(i, o) {
    answers[i] = o;
  }
  function selectRating(i, n) {
    answers[i] = n;
  }
  function toggleMulti(i, o) {
    if (!answers[i]) answers[i] = [];
    const curr = answers[i];
    const idx = curr.indexOf(o);
    if (idx > -1) curr.splice(idx, 1);
    else curr.push(o);
  }

  function goNext() {
    if (step.value < questions.length - 1) step.value++;
    else submit();
  }

  function submit() {
    if (auth.currentUser) auth.currentUser.status = "waiting";
    showToast("Анкету надіслано! 🎉");
    router.push("/waiting");
  }

  function logout() {
    auth.logout();
    router.push("/");
  }
</script>
