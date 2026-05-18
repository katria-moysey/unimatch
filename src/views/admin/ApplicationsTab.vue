<template>
  <div>
    <div v-if="applications.length === 0" class="tcenter" style="padding: 28px">
      <p>Заявок ще немає.</p>
    </div>

    <div v-else>
      <div class="flex gap8" style="margin-bottom: 14px; flex-wrap: wrap">
        <button
          v-for="f in filters"
          :key="f.val"
          class="btn btn-ghost btn-sm"
          :style="
            filter === f.val
              ? 'background:var(--ac2);color:var(--ac);border-color:var(--ac3)'
              : ''
          "
          @click="filter = f.val"
        >
          {{ f.label }}
        </button>
      </div>

      <table class="tbl">
        <thead>
          <tr>
            <th>Кандидат</th>
            <th>Факультет</th>
            <th>Курс</th>
            <th>Мотивація</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="app in filtered" :key="app.id">
            <td>
              <strong>{{ app.name }}</strong
              ><br />
              <span style="font-size: 11px; color: var(--text2)">{{
                app.email
              }}</span>
            </td>
            <td>{{ app.faculty }}</td>
            <td>{{ app.year }}</td>
            <td
              style="
                max-width: 200px;
                font-size: 12px;
                color: var(--text2);
                font-style: italic;
              "
            >
              "{{ app.motivation.slice(0, 80)
              }}{{ app.motivation.length > 80 ? "…" : "" }}"
            </td>
            <td>
              <span class="badge" :class="statusClass(app.status)">{{
                app.status
              }}</span>
            </td>
            <td>
              <div class="flex gap8" v-if="app.status === 'pending'">
                <button
                  class="btn btn-secondary btn-xs"
                  @click="$emit('approve', app)"
                >
                  Схвалити ✓
                </button>
                <button
                  class="btn btn-danger btn-xs"
                  @click="$emit('reject', app)"
                >
                  Відхилити ✕
                </button>
              </div>
              <span v-else style="font-size: 11px; color: var(--text3)"
                >Розглянуто</span
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from "vue";

  const props = defineProps({
    applications: { type: Array, required: true },
  });
  defineEmits(["approve", "reject"]);

  const filters = [
    { val: "all", label: "Всі" },
    { val: "pending", label: "Очікують" },
    { val: "approved", label: "Схвалені" },
    { val: "rejected", label: "Відхилені" },
  ];
  const filter = ref("all");
  const filtered = computed(() =>
    filter.value === "all"
      ? props.applications
      : props.applications.filter((a) => a.status === filter.value),
  );

  function statusClass(s) {
    return (
      { approved: "b-active", rejected: "b-blocked", pending: "b-waiting" }[
        s
      ] ?? ""
    );
  }
</script>
