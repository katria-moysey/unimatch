<template>
  <div class="land-page">
    <nav class="land-nav">
      <div class="land-logo" style="font-size: 22px">
        Знайди своє <span style="color: var(--gold)">пітятко</span>
      </div>
      <div class="land-nav-links">
        <button class="land-nav-link" @click="scrollTo('how')">
          Як це працює
        </button>
        <button class="land-nav-link" @click="scrollTo('portals')">
          Приєднатися
        </button>
        <button class="land-nav-link" @click="scrollTo('faq')">FAQ</button>
        <button class="land-nav-link" @click="scrollTo('contact')">
          Контакти
        </button>
      </div>
      <div class="land-nav-actions">
        <button
          class="land-btn-outline"
          style="color: #0056b3; border-color: #0056b3"
          @click="go('user')"
        >
          Увійти
        </button>
        <button
          class="land-btn-gold"
          style="background: #ffd700; color: #003366"
          @click="go('user')"
        >
          Почати →
        </button>
      </div>
    </nav>

    <div
      style="
        background: linear-gradient(
          145deg,
          #e6f2ff 0%,
          #99ccff 50%,
          #4da6ff 100%
        );
      "
    >
      <div class="land-hero">
        <div class="land-hero-text">
          <h1 class="land-h1" style="color: #002b5e">
            Підбір пари здійснюється <em>людиною</em>, а не алгоритмом
          </h1>
          <p class="land-hero-sub" style="color: #003366">
            Профілі залишаються анонімними, а кожне знайомство має сенс.
            Створено для студентів, які шукають справжніх зв'язків.
          </p>
          <div class="land-hero-actions">
            <div style="display: flex; gap: 12px">
              <button
                class="land-cta"
                style="
                  background: #ffd700;
                  color: #003366;
                  box-shadow: 0 4px 14px rgba(255, 215, 0, 0.4);
                "
                @click="go('user')"
              >
                Почати →
              </button>
              <button
                class="land-cta-sec"
                style="background: rgba(255, 255, 255, 0.8); color: #0056b3"
                @click="scrollTo('how')"
              >
                Як це працює
              </button>
            </div>
          </div>
        </div>

        <div
          class="land-hero-img"
          style="
            padding: 0;
            background: #fff8cc;
            border: 4px solid #fff;
            position: relative;
          "
        >
          <div
            style="
              font-size: 130px;
              display: flex;
              justify-content: center;
              align-items: center;
              gap: 10px;
              width: 100%;
              height: 100%;
            "
          >
            <span style="transform: rotate(-10deg) translateY(10px)">🐥</span>
            <span style="transform: scaleX(-1) rotate(-10deg) translateY(10px)"
              >🐥</span
            >
          </div>
          <div style="position: absolute; top: 40px; font-size: 42px">💕</div>
        </div>
      </div>
    </div>

    <div id="how" style="background: var(--lbg)">
      <div class="land-section">
        <h2 class="land-section-title">Як працює система</h2>
        <p class="land-section-sub">
          Простий процес під керівництвом людини, створений для ретельного
          підбору та серйозних намірів
        </p>
        <div class="land-how-grid">
          <div class="land-how-card" v-for="step in howSteps" :key="step.title">
            <div class="land-how-icon">
              <svg viewBox="0 0 24 24" v-html="step.icon"></svg>
            </div>
            <div class="land-how-title">{{ step.title }}</div>
            <p class="land-how-desc">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <div id="portals" class="land-portals-bg">
      <div class="land-portals-inner">
        <h2 class="land-section-title">Оберіть свою роль</h2>
        <p class="land-section-sub">
          Незалежно від того, чи шукаєте ви пару, хочете допомогти іншим або
          керувати платформою
        </p>
        <div class="land-portal-grid">
          <div class="land-portal-card user-card" @click="go('user')">
            <span class="land-portal-emoji">🎓</span>
            <div class="land-portal-name">Студент</div>
            <p class="land-portal-desc">
              Знайдіть друзів або свою ідеальну пару в університеті. Заповніть
              профіль і дозвольте метчмейкерам зробити свою справу.
            </p>
            <button class="land-portal-btn" style="background: #0056b3">
              Увійти як студент →
            </button>
          </div>
          <div
            class="land-portal-card mm-card"
            @click="router.push('/mm-apply')"
          >
            <span class="land-portal-emoji">💫</span>
            <div class="land-portal-name">Стати метчмейкером</div>
            <p class="land-portal-desc">
              Допоможіть створювати значущі зв'язки для студентів. Подайте
              заявку та дочекайтеся схвалення адміністратора.
            </p>
            <button class="land-portal-btn" style="background: #5b6fa8">
              Подати заявку →
            </button>
          </div>
          <div
            class="land-portal-card admin-card"
            @click="router.push('/admin-choose')"
          >
            <span class="land-portal-emoji">🛡️💕</span>
            <div class="land-portal-name">Адмін та Метчмейкер</div>
            <p class="land-portal-desc">
              Управління платформою та доступ для метчмейкерів. Оберіть свою
              роль на наступній сторінці.
            </p>
            <button class="land-portal-btn" style="background: #b05030">
              Увійти →
            </button>
          </div>
        </div>
      </div>
    </div>

    <div id="faq" style="background: var(--lbg)">
      <div class="land-faq-section">
        <h2 class="land-section-title">Часті питання (FAQ)</h2>
        <div style="margin-top: 36px">
          <div class="land-faq-item" v-for="(faq, i) in faqs" :key="i">
            <div class="land-faq-q" @click="faq.open = !faq.open">
              {{ faq.q }}
              <svg
                class="land-faq-chevron"
                :class="{ open: faq.open }"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
            <div class="land-faq-a" :class="{ open: faq.open }">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="contact" style="background: var(--lbg2); padding: 48px">
      <div style="max-width: 600px; margin: 0 auto; text-align: center">
        <h2
          style="
            font-family: &quot;DM Serif Display&quot;, serif;
            font-size: 32px;
            color: var(--navy);
            letter-spacing: -0.6px;
            margin-bottom: 10px;
          "
        >
          Зв'язатися з нами
        </h2>
        <p style="color: #4a5a7a; font-size: 15px; margin-bottom: 28px">
          Маєте запитання, проблему або хочете стати партнером?
        </p>
        <div
          style="
            background: #fff;
            border-radius: 14px;
            padding: 28px 32px;
            border: 1px solid rgba(0, 0, 0, 0.07);
            box-shadow: 0 2px 16px rgba(26, 35, 64, 0.07);
          "
        >
          <div
            style="
              display: flex;
              align-items: center;
              gap: 14px;
              margin-bottom: 16px;
            "
          >
            <div
              style="
                width: 42px;
                height: 42px;
                border-radius: 10px;
                background: #fff8cc;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                flex-shrink: 0;
              "
            >
              📧
            </div>
            <div style="text-align: left">
              <div
                style="
                  font-size: 11px;
                  font-weight: 700;
                  text-transform: uppercase;
                  letter-spacing: 0.5px;
                  color: #8a9ab8;
                  margin-bottom: 2px;
                "
              >
                Ел. пошта адміністратора
              </div>
              <a
                href="mailto:admin@uni.edu"
                style="
                  font-size: 16px;
                  font-weight: 600;
                  color: var(--navy);
                  text-decoration: none;
                "
                >admin@uni.edu</a
              >
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 14px">
            <div
              style="
                width: 42px;
                height: 42px;
                border-radius: 10px;
                background: #e6f2ff;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                flex-shrink: 0;
              "
            >
              🛡️
            </div>
            <div style="text-align: left">
              <div
                style="
                  font-size: 11px;
                  font-weight: 700;
                  text-transform: uppercase;
                  letter-spacing: 0.5px;
                  color: #8a9ab8;
                  margin-bottom: 2px;
                "
              >
                Підтримка та модерація
              </div>
              <a
                href="mailto:support@unimatch.edu"
                style="
                  font-size: 16px;
                  font-weight: 600;
                  color: var(--navy);
                  text-decoration: none;
                "
                >support@unimatch.edu</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="land-footer">
      <div class="land-footer-logo" style="font-size: 18px">
        Знайди своє <span style="color: var(--gold)">пітятко</span>
      </div>
      <div class="land-footer-sub">
        Підбір пари студентам за допомогою людей · © 2026 Знайди своє пітятко
      </div>
    </div>
  </div>
</template>

<script setup>
  import { reactive } from "vue";
  import { useRouter } from "vue-router";

  const router = useRouter();

  function go(role) {
    router.push(`/login/${role}`);
  }
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const howSteps = [
    {
      title: "Реєстрація",
      icon: '<path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>',
      desc: "Заповніть детальну анкету, щоб приєднатися до пулу.",
    },
    {
      title: "Підбір пари",
      icon: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4"/><path d="M16 11l2 2 4-4"/>',
      desc: "Наші метчмейкери вручну підбирають пари на основі сумісності та індивідуального підходу.",
    },
    {
      title: "Поступове відкриття",
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      desc: "Профілі відкриваються поетапно: спочатку анонімна біографія, потім фотографії (за згодою).",
    },
    {
      title: "Зв'язок",
      icon: '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>',
      desc: "Лише коли обидві сторони згодні, ми допомагаємо налагодити безпечний і змістовний контакт.",
    },
  ];

  const faqs = reactive([
    {
      q: "Для кого цей сервіс?",
      a: "Сервіс створений для студентів університетів, які шукають справжніх зв'язків — як романтичних, так і дружніх.",
      open: false,
    },
    {
      q: "Як це працює?",
      a: "Після заповнення анкети профілю наші метчмейкери (реальні люди) перевіряють ваші відповіді та вручну підбирають сумісні пари. Профілі відкриваються поетапно.",
      open: false,
    },
    {
      q: "Чим відрізняється цей сервіс?",
      a: "На відміну від додатків з алгоритмами, кожен збіг тут розглядається і затверджується справжнім метчмейкером, який враховує сумісність, цінності та контекст, а не просто свайпи.",
      open: false,
    },
  ]);
</script>
