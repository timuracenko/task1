<script setup lang="ts">
import type { TimeEvent } from '~/types/models'
import { formatDateTime } from '~/utils/labels'

defineProps<{
  events: TimeEvent[]
}>()

const typeLabel: Record<TimeEvent['type'], string> = {
  created: 'Создана',
  assigned: 'Назначен исполнитель',
  status_change: 'Смена статуса',
  comment: 'Комментарий',
  priority_change: 'Приоритет',
  attachment: 'Файл'
}

const typeIcon: Record<TimeEvent['type'], string> = {
  created: '＋',
  assigned: '→',
  status_change: '⇄',
  comment: '💬',
  priority_change: '⚑',
  attachment: '📎'
}
</script>

<template>
  <ol class="timeline">
    <li
      v-for="(ev, i) in events"
      :key="ev.id"
      class="timeline__item"
      :class="{ 'timeline__item--first': i === 0 }"
    >
      <div class="timeline__marker" aria-hidden="true">{{ typeIcon[ev.type] }}</div>
      <div class="timeline__body">
        <p class="timeline__title">
          <span class="timeline__type">{{ typeLabel[ev.type] }}</span>
          <span class="timeline__desc" v-if="ev.description">— {{ ev.description }}</span>
        </p>
        <p class="timeline__meta text-muted">
          {{ ev.title }} · {{ ev.author }} · {{ formatDateTime(ev.created_at) }}
        </p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.timeline__item {
  position: relative;
  display: flex;
  gap: 14px;
  padding-bottom: 22px;
}
.timeline__item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 28px;
  bottom: 0;
  width: 2px;
  background: var(--color-border);
}
.timeline__marker {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #eef0fb;
  color: var(--color-primary);
  display: grid;
  place-items: center;
  font-size: 13px;
  flex-shrink: 0;
  border: 1px solid var(--color-border);
}
.timeline__body {
  padding-top: 3px;
}
.timeline__title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
}
.timeline__type {
  font-weight: 600;
}
.timeline__desc {
  color: var(--color-text-secondary);
  font-weight: 400;
}
.timeline__meta {
  margin: 2px 0 0;
  font-size: 12px;
}
</style>