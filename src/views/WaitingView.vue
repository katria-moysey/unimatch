<template>
  <div class="app-shell" :data-mode="match.mode">
    <AppTopbar
      :user="auth.currentUser"
      route="waiting"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div class="page">
      <div class="tcenter" style="padding: 28px 0">
        <div class="spin">{{ match.mode === "romance" ? "💕" : "🔍" }}</div>
        <h1 style="margin-top: 14px">Шукаємо вашу пару</h1>
        <p>Метчмейкери творять магію. Пограйте, поки чекаєте!</p>
        <div class="dots">
          <div class="dot" />
          <div class="dot" />
          <div class="dot" />
        </div>
      </div>

      <div class="card" style="max-width: 560px; margin: 0 auto 20px">
        <div
          style="
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 6px;
          "
        >
          <span style="font-size: 22px">🧠</span>
          <h2 style="margin: 0">Особистісний тест</h2>
          <span
            v-if="mbtiResult"
            style="
              background: var(--ac2);
              color: var(--ac);
              font-weight: 700;
              font-size: 13px;
              padding: 3px 10px;
              border-radius: 20px;
              border: 1px solid var(--ac3);
            "
            >{{ mbtiResult }}</span
          >
        </div>

        <p
          v-if="!mbtiResult"
          style="font-size: 13px; color: var(--text2); margin-bottom: 18px"
        >
          Дайте відповіді на 8 коротких запитань, щоб метчмейкери знайшли вам
          найкращу пару.
        </p>

        <div v-if="mbtiResult" style="text-align: center; padding: 16px 0">
          <div style="font-size: 48px; margin-bottom: 10px">
            {{ meta?.emoji }}
          </div>
          <div
            style="
              font-size: 22px;
              font-weight: 800;
              color: var(--navy);
              letter-spacing: 1px;
            "
          >
            {{ mbtiResult }}
          </div>
          <div
            style="
              font-size: 15px;
              font-weight: 600;
              color: var(--ac);
              margin: 4px 0 8px;
            "
          >
            {{ meta?.title }}
          </div>
          <p
            style="
              font-size: 13px;
              color: var(--text2);
              line-height: 1.6;
              margin-bottom: 14px;
            "
          >
            {{ meta?.desc }}
          </p>
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              gap: 6px;
              justify-content: center;
              margin-bottom: 14px;
            "
          >
            <span v-for="t in meta?.traits" :key="t" class="tag">{{ t }}</span>
          </div>
          <button class="btn btn-ghost btn-sm" @click="mbtiRetake">
            Пройти знову ↺
          </button>
        </div>

        <div v-else>
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 14px;
            "
          >
            <div style="font-size: 12px; color: var(--text2)">
              Питання {{ mbtiStep + 1 }} з {{ mbtiQs.length }}
            </div>
            <div
              style="
                background: var(--border2);
                border-radius: 10px;
                height: 6px;
                width: 140px;
                overflow: hidden;
              "
            >
              <div
                :style="{
                  width: ((mbtiStep + 1) / mbtiQs.length) * 100 + '%',
                  height: '100%',
                  background: 'var(--ac)',
                  borderRadius: '10px',
                  transition: 'width 0.3s',
                }"
              ></div>
            </div>
          </div>
          <div
            style="
              font-size: 16px;
              font-weight: 600;
              color: var(--navy);
              margin-bottom: 16px;
              line-height: 1.4;
            "
          >
            {{ mbtiQs[mbtiStep].q }}
          </div>
          <div style="display: flex; flex-direction: column; gap: 9px">
            <button
              v-for="opt in mbtiQs[mbtiStep].opts"
              :key="opt.label"
              @click="mbtiAnswer(opt.val)"
              class="opt-btn"
              style="text-align: left; padding: 12px 16px"
            >
              {{ opt.label }}
            </button>
          </div>
          <div style="text-align: center; margin-top: 14px">
            <button
              class="btn btn-ghost btn-sm"
              v-if="mbtiStep > 0"
              @click="mbtiStep--"
            >
              ← Назад
            </button>
          </div>
        </div>
      </div>

      <div class="game-area">
        <div class="game-label">🃏 Гра на пам'ять — знайдіть усі пари!</div>
        <div class="emgrid">
          <div
            v-for="(c, i) in board"
            :key="i"
            class="emcell"
            :class="{
              flip: flipped.includes(i) || solved.includes(i),
              done: solved.includes(i),
            }"
            @click="flipCard(i)"
          >
            {{ flipped.includes(i) || solved.includes(i) ? c.e : "❓" }}
          </div>
        </div>
        <div
          style="
            font-size: 12px;
            color: var(--text2);
            margin-top: 10px;
            text-align: center;
          "
        >
          Пари: {{ solved.length / 2 }} / {{ board.length / 2 }} · Ходи:
          {{ moves }}
        </div>
        <button
          v-if="solved.length === board.length"
          class="btn btn-secondary btn-sm mt16"
          style="display: block; margin: 10px auto 0"
          @click="resetGame"
        >
          Грати ще раз 🔄
        </button>
      </div>

      <div class="card tcenter" v-if="match.matchedUser">
        <p>Вам вже підібрали пару? Перегляньте результати!</p>
        <button
          class="btn btn-primary"
          style="margin-top: 10px"
          @click="router.push('/matches')"
        >
          Переглянути пару →
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useMatchStore } from "../stores/match";
  import { useToast } from "../composables/useToast";
  import { mbtiQs, mbtiMeta } from "../composables/useMbti";
  import AppTopbar from "../components/AppTopbar.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  function logout() {
    auth.logout();
    router.push("/");
  }

  const mbtiStep = ref(0);
  const mbtiAnswers = ref([]);
  const mbtiResult = ref(null);
  const meta = computed(() =>
    mbtiResult.value ? mbtiMeta[mbtiResult.value] : null,
  );

  function mbtiAnswer(val) {
    mbtiAnswers.value[mbtiStep.value] = val;
    if (mbtiStep.value < mbtiQs.length - 1) {
      mbtiStep.value++;
    } else {
      const count = (d) => mbtiAnswers.value.filter((a) => a === d).length;
      const E = count("E") >= count("I") ? "E" : "I";
      const S = count("S") >= count("N") ? "S" : "N";
      const T = count("T") >= count("F") ? "T" : "F";
      const J = count("J") >= count("P") ? "J" : "P";
      mbtiResult.value = E + S + T + J;
      showToast(`🧠 Ваш тип: ${mbtiResult.value}!`);
    }
  }
  function mbtiRetake() {
    mbtiResult.value = null;
    mbtiStep.value = 0;
    mbtiAnswers.value = [];
  }

  const emojis = ["🌟", "🦊", "🎨", "🎵", "🏄", "🍕", "🌈", "🦋"];
  const board = ref([]);
  const flipped = ref([]);
  const solved = ref([]);
  const moves = ref(0);

  function resetGame() {
    board.value = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((e, i) => ({ e, i }));
    flipped.value = [];
    solved.value = [];
    moves.value = 0;
  }
  resetGame();

  function flipCard(i) {
    if (
      flipped.value.includes(i) ||
      solved.value.includes(i) ||
      flipped.value.length === 2
    )
      return;
    flipped.value = [...flipped.value, i];
    if (flipped.value.length === 2) {
      moves.value++;
      const [a, b] = flipped.value;
      if (board.value[a].e === board.value[b].e) {
        solved.value = [...solved.value, a, b];
        flipped.value = [];
        if (solved.value.length === board.value.length)
          showToast("🎉 Усі пари знайдено!");
      } else {
        setTimeout(() => {
          flipped.value = [];
        }, 900);
      }
    }
  }
</script>
