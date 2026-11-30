<script setup lang="ts">
import { initials } from '~/utils/labels'

withDefaults(
  defineProps<{
    name: string
    color?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { color: '#6366f1', size: 'md' }
)
</script>

<template>
  <span
    class="avatar"
    :class="`avatar--${size}`"
    :style="{ backgroundColor: color }"
    :title="name"
    aria-hidden="true"
  >
    {{ initials(name) }}
  </span>
</template>

<style scoped>
.avatar {
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  font-weight: 600;
  flex-shrink: 0;
  user-select: none;
}
.avatar--sm {
  width: 26px;
  height: 26px;
  font-size: 11px;
}
.avatar--md {
  width: 36px;
  height: 36px;
  font-size: 13px;
}
.avatar--lg {
  width: 48px;
  height: 48px;
  font-size: 16px;
}
</style>