<template>
  <nav class="topbar">
    <div class="tlogo">
      Знайди своє <span style="color: #ffd700">пітятко</span>
    </div>
    <div class="tnav">
      <span class="role-chip" :class="'chip-' + user?.role">
        {{ roleEmoji }} {{ user?.name?.split(" ")?.[0] }}
      </span>

      <template v-if="user?.role === 'user'">
        <button
          class="tnav-pill"
          :class="{ active: route === 'matches' }"
          @click="$emit('go', 'matches')"
        >
          Пари
        </button>
        <button
          class="tnav-pill"
          :class="{ active: route === 'waiting' }"
          @click="$emit('go', 'waiting')"
        >
          Кімната очікування
        </button>
      </template>

      <template v-if="user?.role === 'matchmaker'">
        <button
          class="tnav-pill"
          :class="{ active: route === 'matchmaker' }"
          @click="$emit('go', 'matchmaker')"
        >
          Панель керування
        </button>
      </template>

      <template v-if="user?.role === 'admin'">
        <button
          class="tnav-pill"
          :class="{ active: route === 'admin' }"
          @click="$emit('go', 'admin')"
        >
          Панель адміна
        </button>
      </template>

      <button class="tnav-pill" style="color: #c0392b" @click="$emit('logout')">
        Вийти
      </button>
    </div>
  </nav>
</template>

<script setup>
  import { computed } from "vue";

  const props = defineProps({
    user: { type: Object, default: null },
    route: { type: String, default: "" },
  });
  defineEmits(["go", "logout"]);

  const roleEmoji = computed(() => {
    if (!props.user) return "";
    return props.user.role === "user"
      ? "🎓"
      : props.user.role === "matchmaker"
        ? "🔮"
        : "🛡️";
  });
</script>
