<template>
  <div class="login-screen login-bg-matchmaker">
    <div class="login-box" style="max-width: 460px">
      <div class="back-link" @click="router.push('/')">← Назад до порталів</div>
      <div class="login-role-badge badge-matchmaker">
        <span>💫</span> Заявка на метчмейкера
      </div>

      <div v-if="submitted" style="text-align: center; padding: 20px 0">
        <div style="font-size: 48px; margin-bottom: 16px">✅</div>
        <h2>Заявку надіслано!</h2>
        <p
          style="
            color: var(--text2);
            font-size: 14px;
            line-height: 1.65;
            margin-bottom: 20px;
          "
        >
          Ваша заявка розглядається нашою командою адміністраторів. Ви отримаєте
          електронного листа на <strong>{{ form.email }}</strong> після
          схвалення.
        </p>
        <p style="font-size: 13px; color: var(--text3)">
          Вже схвалено? Використайте <strong>Вхід для метчмейкера</strong>.
        </p>
      </div>

      <div v-else>
        <div class="login-title">Подати заявку на метчмейкера</div>
        <div class="login-sub">
          Розкажіть про себе — адміністратори розглядають усі заявки
        </div>
        <div class="fg" style="margin-top: 20px">
          <label>Повне ім'я</label>
          <input v-model="form.name" placeholder="Ваше повне ім'я" />
        </div>
        <div class="fg">
          <label>Університетська ел. пошта</label
          ><input
            v-model="form.email"
            type="email"
            placeholder="you@university.edu"
          />
        </div>
        <div class="fg">
          <label>Факультет / Кафедра</label
          ><input
            v-model="form.faculty"
            placeholder="напр., Психологія, Соціологія…"
          />
        </div>
        <div class="fg">
          <label>Курс навчання</label>
          <select v-model="form.year">
            <option value="">Оберіть курс</option>
            <option
              v-for="y in [
                '2-й курс',
                '3-й курс',
                '4-й курс',
                'Магістратура',
                'Аспірантура',
                'Співробітник',
              ]"
              :key="y"
            >
              {{ y }}
            </option>
          </select>
        </div>
        <div class="fg">
          <label>Чому ви хочете стати метчмейкером?</label>
          <textarea
            v-model="form.motivation"
            placeholder="Розкажіть про свою мотивацію, релевантний досвід або навички…"
            style="min-height: 90px"
          ></textarea>
        </div>
        <button
          class="btn btn-primary btn-full"
          :disabled="
            !form.name ||
            !form.email ||
            !form.faculty ||
            !form.year ||
            !form.motivation
          "
          @click="submit"
        >
          Надіслати заявку →
        </button>
        <p
          style="
            text-align: center;
            margin-top: 14px;
            font-size: 13px;
            color: var(--text2);
          "
        >
          Вже схвалено? Використайте <strong>Вхід для метчмейкера</strong>.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../stores/auth";
  import { useToast } from "../composables/useToast";

  const router = useRouter();
  const auth = useAuthStore();
  const { showToast } = useToast();

  const submitted = ref(false);
  const form = reactive({
    name: "",
    email: "",
    faculty: "",
    year: "",
    motivation: "",
  });

  function submit() {
    auth.applyMatchmaker({ ...form });
    submitted.value = true;
    showToast("Заявку надіслано! ✅");
  }
</script>
