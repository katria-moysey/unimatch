<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal">
      <h3>{{ title }}</h3>
      <p>{{ subtitle }}</p>

      <div class="reject-reasons">
        <div
          v-for="r in reasons"
          :key="r"
          class="reject-option"
          :class="{ sel: selected === r }"
          @click="selected = r"
        >
          {{ r }}
        </div>
      </div>

      <div class="fg" v-if="showNote">
        <label>{{ noteLabel }}</label>
        <textarea v-model="note" :placeholder="notePlaceholder"></textarea>
      </div>

      <div class="flex gap12 mt16">
        <button class="btn btn-ghost" style="flex: 1" @click="$emit('cancel')">
          Скасувати
        </button>
        <button
          class="btn btn-danger"
          style="flex: 1"
          :disabled="!selected"
          @click="$emit('confirm', { reason: selected, note })"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from "vue";

  defineProps({
    title: { type: String, default: "Відхилити?" },
    subtitle: { type: String, default: "Оберіть причину." },
    reasons: { type: Array, required: true },
    showNote: { type: Boolean, default: true },
    noteLabel: { type: String, default: "Додати примітку (необов'язково)" },
    notePlaceholder: {
      type: String,
      default: "Будь-який додатковий контекст…",
    },
    confirmLabel: { type: String, default: "Відхилити" },
  });
  defineEmits(["confirm", "cancel"]);

  const selected = ref("");
  const note = ref("");
</script>
