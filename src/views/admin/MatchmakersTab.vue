<template>
  <table class="tbl">
    <thead>
      <tr>
        <th>Метчмейкер</th>
        <th>Створено пар</th>
        <th>Відхилено</th>
        <th>Статус</th>
        <th>Дії</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="m in matchmakers" :key="m.id">
        <td>
          <strong>{{ m.name }}</strong
          ><br />
          <span style="font-size: 11px; color: var(--text2)">{{
            m.email
          }}</span>
        </td>
        <td>{{ m.matched }}</td>
        <td>{{ m.declined }}</td>
        <td>
          <span class="badge" :class="m.suspended ? 'b-suspended' : 'b-active'">
            {{ m.suspended ? "відсторонений" : "активний" }}
          </span>
        </td>
        <td>
          <div class="flex gap8">
            <button
              v-if="!m.suspended"
              class="btn btn-danger btn-xs"
              @click="$emit('suspend', m)"
            >
              Відсторонити
            </button>
            <button
              v-else
              class="btn btn-warn btn-xs"
              @click="$emit('reinstate', m)"
            >
              Відновити
            </button>
            <button class="btn btn-ghost btn-xs" @click="$emit('chat', m)">
              Повідомлення
            </button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
  defineProps({
    matchmakers: { type: Array, required: true },
  });
  defineEmits(["suspend", "reinstate", "chat"]);
</script>
