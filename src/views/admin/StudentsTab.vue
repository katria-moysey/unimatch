<template>
  <div>
    <div class="flex gap8" style="margin-bottom: 14px; flex-wrap: wrap">
      <button
        v-for="f in filters"
        :key="f.val"
        class="btn btn-ghost btn-sm"
        :style="
          uFilter === f.val
            ? 'background:var(--ac2);color:var(--ac);border-color:var(--ac3)'
            : ''
        "
        @click="uFilter = f.val"
      >
        {{ f.label }}
      </button>
    </div>

    <table class="tbl">
      <thead>
        <tr>
          <th>Студент</th>
          <th>Факультет</th>
          <th>Режим</th>
          <th>Статус</th>
          <th>Дії</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in filteredUsers" :key="u.id">
          <td>
            <strong>{{ u.name }}</strong
            ><br />
            <span style="font-size: 11px; color: var(--text2)">{{
              u.email
            }}</span>
          </td>
          <td>{{ u.faculty }}</td>
          <td>{{ u.mode === "romance" ? "💕" : "🤝" }}</td>
          <td>
            <span class="badge" :class="'b-' + u.status">{{ u.status }}</span>
          </td>
          <td>
            <div class="flex gap8">
              <button
                v-if="u.status !== 'blocked'"
                class="btn btn-danger btn-xs"
                @click="$emit('block', u)"
              >
                Заблокувати
              </button>
              <button
                v-else
                class="btn btn-warn btn-xs"
                @click="$emit('unblock', u)"
              >
                Розблокувати
              </button>
              <button class="btn btn-ghost btn-xs" @click="openChat(u)">
                💬 Чат
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <Teleport to="body">
      <div
        v-if="chatOpen"
        style="
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        "
        @click.self="closeChat"
      >
        <div
          style="
            background: var(--surface, #fff);
            border-radius: 18px;
            width: 100%;
            max-width: 440px;
            box-shadow: 0 8px 40px rgba(0, 0, 0, 0.18);
            display: flex;
            flex-direction: column;
            max-height: 80vh;
            overflow: hidden;
          "
        >
          <div
            style="
              display: flex;
              align-items: center;
              gap: 12px;
              padding: 18px 20px;
              border-bottom: 1px solid var(--border2, #eee);
            "
          >
            <div
              style="
                width: 38px;
                height: 38px;
                border-radius: 50%;
                background: var(--ac2, #e8f0fe);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 18px;
                flex-shrink: 0;
              "
            >
              🛡️
            </div>
            <div style="flex: 1; min-width: 0">
              <div style="font-weight: 700; font-size: 14px">
                {{ chatTarget?.name }}
              </div>
              <div style="font-size: 11px; color: var(--text2, #888)">
                {{ chatTarget?.email }} · Повідомлення від адміна
              </div>
            </div>
            <button
              @click="closeChat"
              style="
                background: none;
                border: none;
                font-size: 20px;
                cursor: pointer;
                color: var(--text2, #888);
                padding: 4px;
                line-height: 1;
              "
            >
              ×
            </button>
          </div>

          <div
            ref="msgScroll"
            style="
              flex: 1;
              overflow-y: auto;
              padding: 16px 20px;
              display: flex;
              flex-direction: column;
              gap: 10px;
              min-height: 200px;
            "
          >
            <div
              v-if="chatMsgs.length === 0"
              style="
                text-align: center;
                color: var(--text3, #bbb);
                font-size: 13px;
                margin: auto;
              "
            >
              Ще немає повідомлень. Надішліть перше повідомлення.
            </div>
            <div
              v-for="(msg, i) in chatMsgs"
              :key="i"
              style="display: flex"
              :style="
                msg.from === 'admin'
                  ? 'justify-content:flex-end;'
                  : 'justify-content:flex-start;'
              "
            >
              <div
                style="
                  max-width: 80%;
                  padding: 9px 13px;
                  border-radius: 14px;
                  font-size: 13px;
                  line-height: 1.45;
                "
                :style="
                  msg.from === 'admin'
                    ? 'background:var(--ac,#3a4f8c);color:#fff;border-bottom-right-radius:4px;'
                    : 'background:var(--surface2,#f3f4f6);color:var(--text,#222);border-bottom-left-radius:4px;'
                "
              >
                <div>{{ msg.text }}</div>
                <div style="font-size: 10px; margin-top: 4px; opacity: 0.65">
                  {{ msg.time }}
                </div>
              </div>
            </div>
          </div>

          <div
            style="
              padding: 14px 16px;
              border-top: 1px solid var(--border2, #eee);
              display: flex;
              gap: 10px;
              align-items: flex-end;
            "
          >
            <textarea
              v-model="chatInput"
              placeholder="Написати як адмін…"
              rows="2"
              @keydown.enter.exact.prevent="sendMsg"
              style="
                flex: 1;
                resize: none;
                border: 2px solid var(--border2, #ddd);
                border-radius: 10px;
                padding: 9px 12px;
                font-family: inherit;
                font-size: 13px;
                background: var(--surface2, #f7f7f7);
                color: var(--text, #222);
                outline: none;
                line-height: 1.4;
              "
            ></textarea>
            <button
              @click="sendMsg"
              :disabled="!chatInput.trim()"
              style="
                padding: 9px 18px;
                border-radius: 10px;
                border: none;
                font-weight: 700;
                font-size: 13px;
                cursor: pointer;
                transition: all 0.15s;
                white-space: nowrap;
              "
              :style="
                chatInput.trim()
                  ? 'background:var(--ac,#3a4f8c);color:#fff;'
                  : 'background:var(--surface2,#eee);color:var(--text3,#bbb);cursor:not-allowed;'
              "
            >
              Надіслати 🛡️
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
  import { ref, computed, nextTick } from "vue";

  const props = defineProps({
    users: { type: Array, required: true },
  });
  defineEmits(["block", "unblock"]);

  const filters = [
    { val: "all", label: "Всі студенти" },
    { val: "waiting", label: "Очікують" },
    { val: "matched", label: "У парі" },
    { val: "blocked", label: "Заблоковані" },
  ];
  const uFilter = ref("all");
  const filteredUsers = computed(() =>
    uFilter.value === "all"
      ? props.users
      : props.users.filter((u) => u.status === uFilter.value),
  );

  const chatOpen = ref(false);
  const chatTarget = ref(null);
  const chatMsgs = ref([]);
  const chatInput = ref("");
  const msgScroll = ref(null);

  function openChat(u) {
    chatTarget.value = u;
    if (!chatHistories[u.id]) chatHistories[u.id] = [];
    chatMsgs.value = chatHistories[u.id];
    chatInput.value = "";
    chatOpen.value = true;
  }

  function closeChat() {
    chatOpen.value = false;
    chatInput.value = "";
  }

  const chatHistories = {};

  function sendMsg() {
    const text = chatInput.value.trim();
    if (!text) return;
    const msg = {
      from: "admin",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    chatMsgs.value.push(msg);
    chatInput.value = "";
    nextTick(() => {
      if (msgScroll.value)
        msgScroll.value.scrollTop = msgScroll.value.scrollHeight;
    });
  }
</script>
