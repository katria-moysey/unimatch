<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal" style="max-width: 480px; padding: 0; overflow: hidden">
      <div class="chat-header flex-between">
        <div>
          <div class="chat-header-name">{{ target?.name }}</div>
          <div class="chat-header-sub">{{ subtitle }}</div>
        </div>
        <button class="btn btn-ghost btn-xs" @click="$emit('close')">✕</button>
      </div>

      <div class="chat-messages" ref="scrollEl">
        <div
          v-for="(m, i) in messages"
          :key="i"
          class="msg"
          :class="
            m.type === 'system'
              ? 'msg-system'
              : m.from === 'me'
                ? 'msg-me'
                : 'msg-them'
          "
        >
          {{ m.text }}
          <div v-if="m.type !== 'system'" class="msg-time">{{ m.time }}</div>
        </div>
        <div v-if="messages.length === 0" class="msg msg-system">
          Ще немає повідомлень. Привітайтеся!
        </div>
      </div>

      <div class="chat-input-row">
        <input
          class="chat-input"
          v-model="draft"
          :placeholder="placeholder"
          @keyup.enter="send"
        />
        <button class="chat-send" @click="send">➤</button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, nextTick } from "vue";

  const props = defineProps({
    target: { type: Object, default: null },
    messages: { type: Array, default: () => [] },
    subtitle: { type: String, default: "Чат" },
    placeholder: { type: String, default: "Напишіть повідомлення…" },
    autoReply: { type: Boolean, default: false }, // симулює відповідь співрозмовника
  });
  const emit = defineEmits(["close", "send"]);

  const draft = ref("");
  const scrollEl = ref(null);

  function now() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function send() {
    if (!draft.value.trim()) return;
    emit("send", {
      from: "me",
      text: draft.value,
      time: now(),
      type: "normal",
    });
    draft.value = "";

    // Автоматична відповідь (для симуляції чату студента)
    if (props.autoReply) {
      setTimeout(() => {
        emit("send", {
          from: "them",
          text: "😏",
          time: now(),
          type: "normal",
        });
      }, 1200);
    }

    nextTick(() => {
      if (scrollEl.value)
        scrollEl.value.scrollTop = scrollEl.value.scrollHeight;
    });
  }
</script>
