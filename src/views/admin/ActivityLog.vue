<template>
  <div>
    <div v-if="log.length === 0" class="tcenter" style="padding: 20px">
      <p>Ще немає активності.</p>
    </div>
    <div v-for="(l, i) in log" :key="i" class="log-item">
      <div class="log-dot" :class="l.type"></div>
      <div class="log-text">{{ l.text }}</div>
      <div class="log-time">{{ l.time }}</div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    log: { type: Array, required: true },
  });
</script>
