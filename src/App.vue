<!-- src/App.vue -->
<template>
  <RouterView />
  <!-- Global toast notification -->
  <div class="toast" v-if="toastMsg">{{ toastMsg }}</div>
</template>

<script setup>
import { useToast } from './composables/useToast'
const { toastMsg } = useToast()
</script>
