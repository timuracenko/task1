<script setup lang="ts">
import type { WorkRequest } from '~/types/models'
import { priorityMeta, statusMeta } from '~/utils/labels'
import { useRequests } from '~/composables/useRequests'

useSeoMeta({
  title: 'Дашборд — WorkFlow'
})

const { requests, loading, error, fetchRequests } = useRequests()

onMounted(() => {
  if (requests.value.length === 0) fetchRequests()
})

const statusCounts = computed(() => {
  const counts: Record<WorkRequest['status'], number> = { open: 0, in_progress: 0, review: 0, closed: 0 }
  for (const r of requests.value) counts[r.status]++
  return counts
})

const priorityCounts = computed(() => {
  const counts: Record<WorkRequest['priority'], number> = { low: 0, medium: 0, high: 0, urgent: 0 }
  for (const r of requests.value) counts[r.priority]++
  return counts
})

const metrics = computed(() => [
  { label: 'Всего заявок', value: requests.value.length, accent: '#6366f1' },
  { label: 'Открыто', value: statusCounts.value.open, accent: '#0369a1' },
  { label: 'В работе', value: statusCounts.value.in_progress, accent: '#7c3aed' },
  { label: 'Закрыто', value: statusCounts.value.closed, accent: '#065f46' }
])
</script>

<template>
  <section class="dashboard">
    <div class="dashboard__head">
      <div>
        <h2 class="dashboard__heading">Обзор</h2>
        <p class="text-secondary">Сводные данные по заявкам команды</p>
      </div>
      <NuxtLink to="/requests">
        <UiButton>Открыть заявки</UiButton>
      </NuxtLink>
    </div>

    <StateLoading v-if="loading" :items="4" title="Загружаем дашборд…" />
    <StateError v-else-if="error" :message="error" retryable @retry="fetchRequests()" />

    <template v-else>
      <div class="dashboard__metrics">
        <div v-for="m in metrics" :key="m.label" class="metric" :style="{ '--accent': m.accent }">
          <span class="metric__value">{{ m.value }}</span>
          <span class="metric__label">{{ m.label }}</span>
        </div>
      </div>

      <div class="dashboard__cols">
        <UiCard class="dashboard__card">
          <h3 class="dashboard__subhead">По статусу</h3>
          <ul class="bars">
            <li v-for="(count, key) in statusCounts" :key="key" class="bars__row">
              <span class="bars__label" :style="{ color: statusMeta[key as keyof typeof statusMeta].color }">
                {{ statusMeta[key as keyof typeof statusMeta].label }}
              </span>
              <div class="bars__track">
                <div
                  class="bars__fill"
                  :style="{
                    width: requests.length ? `${(count / requests.length) * 100}%` : '0%',
                    background: statusMeta[key as keyof typeof statusMeta].color
                  }"
                ></div>
              </div>
              <span class="bars__value">{{ count }}</span>
            </li>
          </ul>
        </UiCard>

        <UiCard class="dashboard__card">
          <h3 class="dashboard__subhead">По приоритету</h3>
          <ul class="bars">
            <li v-for="(count, key) in priorityCounts" :key="key" class="bars__row">
              <span class="bars__label" :style="{ color: priorityMeta[key as keyof typeof priorityMeta].color }">
                {{ priorityMeta[key as keyof typeof priorityMeta].label }}
              </span>
              <div class="bars__track">
                <div
                  class="bars__fill"
                  :style="{
                    width: requests.length ? `${(count / requests.length) * 100}%` : '0%',
                    background: priorityMeta[key as keyof typeof priorityMeta].color
                  }"
                ></div>
              </div>
              <span class="bars__value">{{ count }}</span>
            </li>
          </ul>
        </UiCard>
      </div>
    </template>
  </section>
</template>

<style scoped>
.dashboard__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.dashboard__heading {
  margin: 0;
  font-size: 20px;
}
.dashboard__head p {
  margin: 4px 0 0;
  font-size: 14px;
}

.dashboard__metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.metric {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-md);
  box-shadow: var(--shadow-sm);
  padding: 20px;
  border-top: 3px solid var(--accent);
}
.metric__value {
  display: block;
  font-size: 28px;
  font-weight: 800;
}
.metric__label {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.dashboard__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.dashboard__card {
  padding: 20px;
}
.dashboard__subhead {
  margin: 0 0 16px;
  font-size: 15px;
}

.bars {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.bars__row {
  display: grid;
  grid-template-columns: 90px 1fr 28px;
  align-items: center;
  gap: 12px;
  font-size: 13px;
}
.bars__label {
  font-weight: 600;
}
.bars__track {
  background: #eef0f6;
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
}
.bars__fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.4s ease;
}
.bars__value {
  text-align: right;
  font-weight: 600;
  color: var(--color-text-secondary);
}

@media (max-width: 1279px) and (min-width: 768px) {
  .dashboard__metrics {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 767px) {
  .dashboard__metrics {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .metric {
    padding: 14px;
  }
  .metric__value {
    font-size: 22px;
  }
  .dashboard__cols {
    grid-template-columns: 1fr;
  }
  .bars__row {
    grid-template-columns: 84px 1fr 26px;
  }
}
</style>