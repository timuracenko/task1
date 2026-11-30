<script setup lang="ts">
defineProps<{
  as?: string
  hoverable?: boolean
  padding?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div
    class="card"
    :class="[
      { 'card--hover': hoverable },
      `card--pad-${padding ?? 'md'}`
    ]"
  >
    <slot />
  </div>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-md);
  box-shadow: var(--shadow-sm);
}
.card--pad-sm {
  padding: 14px;
}
.card--pad-md {
  padding: 20px;
}
.card--pad-lg {
  padding: 28px;
}
.card--hover {
  transition: box-shadow 0.15s, transform 0.15s, border-color 0.15s;
}
.card--hover:hover {
  box-shadow: var(--shadow-md);
  border-color: #cdd2e0;
  transform: translateY(-1px);
}
</style>