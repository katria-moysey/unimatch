<template>
  <div
    class="login-screen"
    style="background: linear-gradient(145deg, #f0e8f5, #ddc8f0, #f7f5f0)"
  >
    <div class="login-box" style="max-width: 420px; text-align: center">
      <div
        class="back-link"
        style="justify-content: center"
        @click="router.push('/')"
      >
        ← Назад до порталів
      </div>
      <div style="font-size: 48px; margin: 10px 0 20px">🛡️💕</div>
      <div class="login-title">Ким ви хочете увійти?</div>
      <div class="login-sub" style="margin-bottom: 32px">
        Оберіть свою роль для продовження
      </div>
      <div style="display: flex; flex-direction: column; gap: 14px">
        <div
          @click="router.push('/login/admin')"
          style="
            border: 2px solid rgba(176, 80, 48, 0.25);
            border-radius: 14px;
            padding: 22px 20px;
            cursor: pointer;
            transition: all 0.25s;
            background: #fff;
            text-align: left;
            display: flex;
            align-items: center;
            gap: 16px;
          "
          @mouseover="
            $event.currentTarget.style.cssText +=
              'border-color:#b05030;transform:translateY(-2px)'
          "
          @mouseout="
            $event.currentTarget.style.cssText +=
              'border-color:rgba(176,80,48,0.25);transform:none'
          "
        >
          <div
            style="
              width: 48px;
              height: 48px;
              border-radius: 12px;
              background: #faeee8;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 24px;
              flex-shrink: 0;
            "
          >
            🛡️
          </div>
          <div>
            <div
              style="
                font-weight: 700;
                font-size: 16px;
                color: var(--navy);
                margin-bottom: 3px;
              "
            >
              Адміністратор
            </div>
            <div style="font-size: 13px; color: #5a6a8a">
              Управління платформою, користувачами та метчмейкерами
            </div>
          </div>
          <div style="margin-left: auto; color: #b05030; font-size: 18px">
            →
          </div>
        </div>
        <div
          @click="router.push('/login/matchmaker')"
          style="
            border: 2px solid rgba(91, 111, 168, 0.25);
            border-radius: 14px;
            padding: 22px 20px;
            cursor: pointer;
            transition: all 0.25s;
            background: #fff;
            text-align: left;
            display: flex;
            align-items: center;
            gap: 16px;
          "
          @mouseover="
            $event.currentTarget.style.cssText +=
              'border-color:#5b6fa8;transform:translateY(-2px)'
          "
          @mouseout="
            $event.currentTarget.style.cssText +=
              'border-color:rgba(91,111,168,0.25);transform:none'
          "
        >
          <div
            style="
              width: 48px;
              height: 48px;
              border-radius: 12px;
              background: #e8edf8;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 24px;
              flex-shrink: 0;
            "
          >
            💕
          </div>
          <div>
            <div
              style="
                font-weight: 700;
                font-size: 16px;
                color: var(--navy);
                margin-bottom: 3px;
              "
            >
              Метчмейкер
            </div>
            <div style="font-size: 13px; color: #5a6a8a">
              Перегляд профілів та створення значущих пар
            </div>
          </div>
          <div style="margin-left: auto; color: #5b6fa8; font-size: 18px">
            →
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { useRouter } from "vue-router";
  const router = useRouter();
</script>
