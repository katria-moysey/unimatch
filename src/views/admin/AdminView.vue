<template>
  <div class="app-shell">
    <AppTopbar
      :user="auth.currentUser"
      route="admin"
      @go="(r) => router.push('/' + r)"
      @logout="logout"
    />

    <div class="page page-wide">
      <div class="flex-between" style="margin-bottom: 22px">
        <h1>🛡️ Панель адміністратора</h1>
        <span
          class="badge b-suspended"
          style="font-size: 12px; padding: 5px 12px"
          >АДМІН</span
        >
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-num">{{ adminUsers.length }}</div>
          <div class="stat-lbl">Студенти</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ matchmakers.length }}</div>
          <div class="stat-lbl">Метчмейкери</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">
            {{ adminUsers.filter((u) => u.status === "blocked").length }}
          </div>
          <div class="stat-lbl">Заблоковані</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">
            {{ matchmakers.filter((m) => m.suspended).length }}
          </div>
          <div class="stat-lbl">Відсторонені ММ</div>
        </div>
      </div>

      <div class="card">
        <div class="tabs-row">
          <button
            class="tab-btn"
            :class="{ act: tab === 'users' }"
            @click="tab = 'users'"
          >
            👥 Студенти
          </button>
          <button
            class="tab-btn"
            :class="{ act: tab === 'matchmakers' }"
            @click="tab = 'matchmakers'"
          >
            🔮 Метчмейкери
          </button>
          <button
            class="tab-btn"
            :class="{ act: tab === 'applications' }"
            @click="tab = 'applications'"
          >
            📝 Заявки
          </button>
          <button
            class="tab-btn"
            :class="{ act: tab === 'log' }"
            @click="tab = 'log'"
          >
            📋 Журнал активності
          </button>
          <button
            class="tab-btn"
            :class="{ act: tab === 'adminchat' }"
            @click="tab = 'adminchat'"
            style="position: relative"
          >
            💬 Чат адмінів
            <span
              v-if="unreadCount > 0"
              style="
                position: absolute;
                top: 6px;
                right: 6px;
                background: #e53935;
                color: #fff;
                font-size: 9px;
                font-weight: 700;
                min-width: 16px;
                height: 16px;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 0 3px;
              "
              >{{ unreadCount }}</span
            >
          </button>
        </div>

        <StudentsTab
          v-if="tab === 'users'"
          :users="adminUsers"
          @block="openBlock"
          @unblock="doUnblock"
        />

        <MatchmakersTab
          v-if="tab === 'matchmakers'"
          :matchmakers="matchmakers"
          @suspend="openSuspend"
          @reinstate="doReinstate"
          @chat="openAdminChat"
        />

        <ApplicationsTab
          v-if="tab === 'applications'"
          :applications="auth.mmApplications"
          @approve="doApproveApp"
          @reject="doRejectApp"
        />

        <ActivityLog v-if="tab === 'log'" :log="match.activityLog" />

        <div
          v-if="tab === 'adminchat'"
          style="
            display: grid;
            grid-template-columns: 220px 1fr;
            gap: 0;
            min-height: 520px;
            border-top: 1px solid var(--border2);
          "
        >
          <div
            style="
              border-right: 1px solid var(--border2);
              display: flex;
              flex-direction: column;
            "
          >
            <div
              style="
                padding: 14px 16px;
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                color: var(--text2);
                border-bottom: 1px solid var(--border2);
              "
            >
              Адміни онлайн
            </div>
            <div style="flex: 1; overflow-y: auto">
              <div
                v-for="admin in otherAdmins"
                :key="admin.id"
                @click="selectAdmin(admin)"
                style="
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  padding: 12px 16px;
                  cursor: pointer;
                  transition: background 0.15s;
                  border-bottom: 1px solid var(--border2);
                "
                :style="
                  selectedAdmin?.id === admin.id
                    ? 'background:var(--ac2);'
                    : 'background:transparent;'
                "
              >
                <div style="position: relative; flex-shrink: 0">
                  <div
                    style="
                      width: 36px;
                      height: 36px;
                      border-radius: 50%;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      font-size: 18px;
                      font-weight: 700;
                    "
                    :style="`background:${admin.color}22;`"
                  >
                    {{ admin.avatar }}
                  </div>
                  <div
                    style="
                      position: absolute;
                      bottom: 1px;
                      right: 1px;
                      width: 9px;
                      height: 9px;
                      border-radius: 50%;
                      background: #4caf50;
                      border: 2px solid var(--surface, #fff);
                    "
                  ></div>
                </div>
                <div style="flex: 1; min-width: 0">
                  <div
                    style="
                      font-weight: 700;
                      font-size: 13px;
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                  >
                    {{ admin.name }}
                  </div>
                  <div style="font-size: 10px; color: var(--text2)">
                    {{ admin.role }}
                  </div>
                </div>
                <div
                  v-if="getUnread(admin.id) > 0"
                  style="
                    background: #e53935;
                    color: #fff;
                    font-size: 9px;
                    font-weight: 700;
                    min-width: 16px;
                    height: 16px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0 3px;
                    flex-shrink: 0;
                  "
                >
                  {{ getUnread(admin.id) }}
                </div>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column">
            <div
              v-if="!selectedAdmin"
              style="
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 10px;
                color: var(--text3);
                padding: 40px;
              "
            >
              <div style="font-size: 48px">💬</div>
              <div
                style="font-weight: 700; font-size: 15px; color: var(--text2)"
              >
                Чат адмінів
              </div>
              <div style="font-size: 13px; text-align: center">
                Оберіть адміна зліва, щоб розпочати приватну бесіду.
              </div>
            </div>

            <template v-else>
              <div
                style="
                  display: flex;
                  align-items: center;
                  gap: 12px;
                  padding: 14px 18px;
                  border-bottom: 1px solid var(--border2);
                "
              >
                <div
                  style="
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 18px;
                  "
                  :style="`background:${selectedAdmin.color}22;`"
                >
                  {{ selectedAdmin.avatar }}
                </div>
                <div style="flex: 1">
                  <div style="font-weight: 700; font-size: 14px">
                    {{ selectedAdmin.name }}
                  </div>
                  <div
                    style="font-size: 11px; color: #4caf50; font-weight: 600"
                  >
                    ● Онлайн · {{ selectedAdmin.role }}
                  </div>
                </div>
                <span
                  style="
                    font-size: 10px;
                    background: var(--ac2);
                    color: var(--ac);
                    padding: 3px 9px;
                    border-radius: 10px;
                    font-weight: 700;
                    border: 1px solid var(--ac3);
                  "
                  >Лише для адмінів</span
                >
              </div>

              <div
                ref="msgScroll"
                style="
                  flex: 1;
                  overflow-y: auto;
                  padding: 16px 18px;
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                  min-height: 300px;
                "
              >
                <div
                  v-if="currentThread.length === 0"
                  style="
                    text-align: center;
                    color: var(--text3);
                    font-size: 13px;
                    margin: auto;
                  "
                >
                  Початок вашої бесіди з {{ selectedAdmin.name }}
                </div>

                <template v-for="(msg, i) in currentThread" :key="i">
                  <div
                    v-if="i === 0 || msg.date !== currentThread[i - 1].date"
                    style="
                      text-align: center;
                      font-size: 10px;
                      color: var(--text3);
                      margin: 4px 0;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    "
                  >
                    <div
                      style="flex: 1; height: 1px; background: var(--border2)"
                    ></div>
                    {{ msg.date }}
                    <div
                      style="flex: 1; height: 1px; background: var(--border2)"
                    ></div>
                  </div>

                  <div
                    style="display: flex; align-items: flex-end; gap: 8px"
                    :style="msg.fromMe ? 'flex-direction:row-reverse;' : ''"
                  >
                    <div
                      style="
                        width: 28px;
                        height: 28px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 14px;
                        flex-shrink: 0;
                      "
                      :style="
                        msg.fromMe
                          ? 'background:#3a4f8c22;'
                          : `background:${selectedAdmin.color}22;`
                      "
                    >
                      {{ msg.fromMe ? "🛡️" : selectedAdmin.avatar }}
                    </div>

                    <div style="max-width: 72%">
                      <div
                        style="
                          padding: 10px 14px;
                          border-radius: 16px;
                          font-size: 13px;
                          line-height: 1.5;
                          word-break: break-word;
                        "
                        :style="
                          msg.fromMe
                            ? 'background:var(--ac,#3a4f8c);color:#fff;border-bottom-right-radius:4px;'
                            : 'background:var(--surface2,#f3f4f6);color:var(--text,#222);border-bottom-left-radius:4px;'
                        "
                      >
                        {{ msg.text }}
                      </div>
                      <div
                        style="
                          font-size: 10px;
                          margin-top: 3px;
                          color: var(--text3);
                        "
                        :style="msg.fromMe ? 'text-align:right;' : ''"
                      >
                        {{ msg.time }}
                      </div>
                    </div>
                  </div>
                </template>
              </div>

              <div
                style="
                  padding: 14px 16px;
                  border-top: 1px solid var(--border2);
                  display: flex;
                  gap: 10px;
                  align-items: flex-end;
                "
              >
                <textarea
                  v-model="chatInput"
                  :placeholder="`Повідомлення для ${selectedAdmin.name}…`"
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
                    transition: border-color 0.15s;
                  "
                  @focus="$event.target.style.borderColor = 'var(--ac)'"
                  @blur="$event.target.style.borderColor = 'var(--border2)'"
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
            </template>
          </div>
        </div>
      </div>
    </div>

    <ChatModal
      v-if="chatOpen"
      :target="chatTarget"
      :messages="chatMsgs"
      subtitle="Повідомлення від адміна"
      placeholder="Написати як адмін…"
      :auto-reply="false"
      @close="chatOpen = false"
      @send="(m) => chatMsgs.push(m)"
    />

    <BlockModal
      v-if="blockOpen"
      :target="blockTarget"
      title="Заблокувати"
      subtitle="Оберіть причину для блокування цього студента."
      :reasons="blockReasons"
      note-label="Додаткові примітки"
      note-placeholder="Бачать лише адміністратори…"
      confirm-label="Заблокувати"
      @confirm="doBlock"
      @cancel="blockOpen = false"
    />

    <BlockModal
      v-if="suspendOpen"
      :target="suspendTarget"
      title="Відсторонити"
      subtitle="Цей метчмейкер втратить доступ до панелі до моменту відновлення."
      :reasons="suspendReasons"
      note-label="Причина для метчмейкера"
      note-placeholder="Поясніть відсторонення…"
      confirm-label="Відсторонити"
      @confirm="doSuspend"
      @cancel="suspendOpen = false"
    />
  </div>
</template>

<script setup>
  import { ref, computed, nextTick, watch } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "../../stores/auth";
  import { useMatchStore } from "../../stores/match";
  import { useToast } from "../../composables/useToast";

  import AppTopbar from "../../components/AppTopbar.vue";
  import ChatModal from "../../components/ChatModal.vue";
  import BlockModal from "../../components/BlockModal.vue";
  import StudentsTab from "./StudentsTab.vue";
  import MatchmakersTab from "./MatchmakersTab.vue";
  import ApplicationsTab from "./ApplicationsTab.vue";
  import ActivityLog from "./ActivityLog.vue";

  const router = useRouter();
  const auth = useAuthStore();
  const match = useMatchStore();
  const { showToast } = useToast();

  function logout() {
    auth.logout();
    router.push("/");
  }

  const adminUsers = ref([
    {
      id: 1,
      name: "Alex Johnson",
      email: "user@uni.edu",
      faculty: "Engineering",
      mode: "romance",
      status: "waiting",
    },
    {
      id: 2,
      name: "Каміла Жмака",
      email: "kamilochkaonelove@gmail.com",
      faculty: "Математики та цифрових технологій",
      mode: "friends",
      status: "waiting",
    },
    {
      id: 5,
      name: "Катя Брила",
      email: "katyabryla@gmail.com",
      faculty: "Математики та цифрових технологій",
      mode: "friends",
      status: "waiting",
    },
    {
      id: 6,
      name: "Omar K.",
      email: "omar@uni.edu",
      faculty: "Business",
      mode: "friends",
      status: "matched",
    },
    {
      id: 7,
      name: "Luca M.",
      email: "luca@uni.edu",
      faculty: "Medicine",
      mode: "romance",
      status: "blocked",
    },
    {
      id: 8,
      name: "Jana P.",
      email: "jana@uni.edu",
      faculty: "Arts",
      mode: "friends",
      status: "waiting",
    },
  ]);

  const matchmakers = ref([
    {
      id: 3,
      name: "Катря Мойсей",
      email: "matchmaker@uni.edu",
      suspended: false,
      suspendReason: "",
      matched: 12,
      declined: 2,
    },
    {
      id: 9,
      name: "Casey Wu",
      email: "casey@uni.edu",
      suspended: false,
      suspendReason: "",
      matched: 8,
      declined: 5,
    },
    {
      id: 10,
      name: "Riley Fox",
      email: "riley@uni.edu",
      suspended: true,
      suspendReason: "Inappropriate decline messages",
      matched: 3,
      declined: 9,
    },
  ]);

  const tab = ref("users");

  const otherAdmins = ref([
    {
      id: "a1",
      name: "Morgan Ellis",
      role: "Головний адмін",
      avatar: "👩‍💼",
      color: "#7c3aed",
    },
    {
      id: "a2",
      name: "Chris Park",
      role: "Адміністратор даних",
      avatar: "🧑‍💻",
      color: "#0891b2",
    },
    {
      id: "a3",
      name: "Sam Nguyen",
      role: "Служба підтримки",
      avatar: "👨‍🔧",
      color: "#b45309",
    },
  ]);

  const selectedAdmin = ref(null);
  const chatInput = ref("");
  const msgScroll = ref(null);

  const threads = ref({});
  const unreadMap = ref({});

  const currentThread = computed(() =>
    selectedAdmin.value ? (threads.value[selectedAdmin.value.id] ?? []) : [],
  );

  const unreadCount = computed(() =>
    Object.values(unreadMap.value).reduce((s, n) => s + n, 0),
  );

  function getUnread(adminId) {
    return unreadMap.value[adminId] ?? 0;
  }

  function selectAdmin(admin) {
    selectedAdmin.value = admin;
    unreadMap.value[admin.id] = 0;
    nextTick(scrollToBottom);
  }

  function scrollToBottom() {
    if (msgScroll.value)
      msgScroll.value.scrollTop = msgScroll.value.scrollHeight;
  }

  function now() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  function today() {
    return new Date().toLocaleDateString([], {
      month: "short",
      day: "numeric",
    });
  }

  function sendMsg() {
    const text = chatInput.value.trim();
    if (!text || !selectedAdmin.value) return;

    const id = selectedAdmin.value.id;
    if (!threads.value[id]) threads.value[id] = [];

    threads.value[id].push({ fromMe: true, text, time: now(), date: today() });
    chatInput.value = "";
    nextTick(scrollToBottom);

    setTimeout(
      () => {
        if (!threads.value[id]) return;
        const replies = [
          "Зрозумів, дякую!",
          "Прийнято.",
          "Зробимо 🛡️",
          "Вже працюю над цим.",
          "Дякую за інформацію!",
        ];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        threads.value[id].push({
          fromMe: false,
          text: reply,
          time: now(),
          date: today(),
        });

        if (selectedAdmin.value?.id !== id) {
          unreadMap.value[id] = (unreadMap.value[id] ?? 0) + 1;
        } else {
          nextTick(scrollToBottom);
        }
      },
      1200 + Math.random() * 800,
    );
  }

  watch(currentThread, () => nextTick(scrollToBottom), { deep: true });

  const blockOpen = ref(false);
  const blockTarget = ref(null);
  const blockReasons = [
    "Неприйнятні повідомлення",
    "Домагання чи булінг",
    "Фейковий профіль",
    "Спам",
    "Дискримінаційна поведінка",
    "Інші порушення",
  ];

  function openBlock(u) {
    blockTarget.value = u;
    blockOpen.value = true;
  }
  function doBlock({ reason }) {
    blockTarget.value.status = "blocked";
    auth.blockUser(blockTarget.value, reason);
    match.addLog(
      "block",
      `Адмін заблокував(-ла) ${blockTarget.value.name}: ${reason}`,
    );
    blockOpen.value = false;
    showToast(`🚫 ${blockTarget.value.name} заблоковано`);
  }
  function doUnblock(u) {
    u.status = "active";
    auth.unblockUser(u);
    match.addLog("warn", `Адмін розблокував(-ла) ${u.name}`);
    showToast(`✅ ${u.name} розблоковано`);
  }

  const suspendOpen = ref(false);
  const suspendTarget = ref(null);
  const suspendReasons = [
    "Неприйнятні повідомлення відмови",
    "Упередженість при підборі",
    "Ігнорування черги",
    "Скарга на домагання",
    "Зловживання даними платформи",
  ];

  function openSuspend(m) {
    suspendTarget.value = m;
    suspendOpen.value = true;
  }
  function doSuspend({ reason }) {
    auth.suspendMM(suspendTarget.value, reason);
    match.addLog(
      "block",
      `Адмін відсторонив(-ла) метчмейкера ${suspendTarget.value.name}: ${reason}`,
    );
    suspendOpen.value = false;
    showToast(`⚠️ ${suspendTarget.value.name} відсторонено`);
  }
  function doReinstate(m) {
    auth.reinstateMM(m);
    match.addLog("warn", `Адмін відновив(-ла) метчмейкера ${m.name}`);
    showToast(`✅ ${m.name} відновлено`);
  }

  function doApproveApp(app) {
    auth.approveMMApp(app);
    match.addLog("match", `Адмін схвалив(-ла) заявку метчмейкера: ${app.name}`);
    showToast(`✅ ${app.name} схвалено як метчмейкера`);
  }
  function doRejectApp(app) {
    auth.rejectMMApp(app);
    match.addLog(
      "reject",
      `Адмін відхилив(-ла) заявку метчмейкера: ${app.name}`,
    );
    showToast(`✕ Заявку ${app.name} відхилено`);
  }

  const chatOpen = ref(false);
  const chatTarget = ref(null);
  const chatMsgs = ref([]);
  function openAdminChat(u) {
    chatTarget.value = u;
    chatMsgs.value = [];
    chatOpen.value = true;
  }
</script>
