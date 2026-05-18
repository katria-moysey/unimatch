// src/composables/useToast.js
// Lightweight toast notification composable
import { ref } from 'vue'

const toastMsg = ref('')
let timer = null

export function useToast() {
  function showToast(msg, duration = 2800) {
    toastMsg.value = msg
    clearTimeout(timer)
    timer = setTimeout(() => { toastMsg.value = '' }, duration)
  }
  return { toastMsg, showToast }
}
