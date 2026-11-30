<script setup lang="ts">
import type { WorkRequest } from '~/types/models'
import { formatDate } from '~/utils/labels'

defineProps<{
  request: WorkRequest
  active?: boolean
}>()

const emit = defineEmits<{
  (e: 'activate', request: WorkRequest): void
}>()
</script>

<template>
  <article
    class="request-card"
    :class="{ 'request-card--active': active }"
    :tabindex="active ? 0 : -1"
    @click="emit('activate', request)"
    @keydown.enter="emit('activate', request)"
  >
    <header class="request-card__head">
      <span class="request-card__number">{{ request.number }}</span>
      <UiBadge kind="status" :status="request.status" />
    </header>
    <h3 class="request-card__title">{{ request.title }}</h3>
    <p class="request-card__meta text-secondary">
      {{ request.department }} · {{ request.category }}
    </p>
    <footer class="request-card__foot">
      <UiBadge kind="priority" :priority="request.priority" />
      <span class="request-card__date text-muted">{{ formatDate(request.updatedAt) }}</span>
    </footer>
  </article>
</template>

<style scoped>
.request-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-md);
  box-shadow: var(--shadow-sm);
  padding: 18px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}
.request-card:hover {
  border-color: #cdd2e0;
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}
.request-card--active {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-focus);
}
.request-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.request-card__number {
  font-weight: 700;
  color: var(--color-primary);
  font-size: 13px;
  letter-spacing: 0.02em;
}
.request-card__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
}
.request-card__meta {
  font-size: 13px;
}
.request-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
}
.request-card__date {
  font-size: 12px;
}
@media (max-width: 767px) {
  .request-card {
    padding: 14px;
  }
}
</style>