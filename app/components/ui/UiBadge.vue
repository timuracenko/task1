<script setup lang="ts">
import { priorityMeta, statusMeta } from '~/utils/labels'
import type { RequestPriority, RequestStatus } from '~/types/models'

const props = withDefaults(
  defineProps<{
    kind?: 'status' | 'priority'
    status?: RequestStatus
    priority?: RequestPriority
  }>(),
  { kind: 'status' }
)

const meta = computed(() => {
  if (props.kind === 'priority' && props.priority) {
    return priorityMeta[props.priority]
  }
  if (props.kind === 'status' && props.status) {
    return statusMeta[props.status]
  }
  return { label: '', color: '#475569', bg: '#f1f5f9' }
})
</script>

<template>
  <span
    class="badge"
    :class="`badge--${kind}`"
    :style="{ color: meta.color, backgroundColor: meta.bg }"
  >
    <span class="badge__dot" :style="{ backgroundColor: meta.color }" aria-hidden="true"></span>
    {{ meta.label }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.badge__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
</style>