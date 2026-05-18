<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal">
      <h3>{{ title }} {{ target?.name }}?</h3>
      <p>{{ subtitle }}</p>

      <div class="block-reasons">
        <div
          v-for="r in reasons"
          :key="r"
          class="block-option"
          :class="{ sel: selected === r }"
          @click="selected = r"
        >
          {{ r }}
        </div>
      </div>

      <div class="fg mt16">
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
    target: { type: Object, default: null },
    title: { type: String, default: "Заблокувати" },
    subtitle: { type: String, default: "Оберіть причину." },
    reasons: { type: Array, required: true },
    noteLabel: { type: String, default: "Додаткові примітки" },
    notePlaceholder: { type: String, default: "Бачать лише адміністратори…" },
    confirmLabel: { type: String, default: "Підтвердити" },
  });
  defineEmits(["confirm", "cancel"]);

  const selected = ref("");
  const note = ref("");
</script>
