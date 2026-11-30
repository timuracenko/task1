<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  items?: number
}>()
</script>

<template>
  <div class="state-loading" role="status" aria-live="polite">
    <div class="state-loading__row">
      <span class="state-loading__spinner" aria-hidden="true"></span>
      <h3 class="state-loading__title">{{ title ?? 'Загрузка…' }}</h3>
    </div>
    <p v-if="message" class="state-loading__message text-secondary">{{ message }}</p>
    <div v-if="items" class="state-loading__skeletons" aria-hidden="true">
      <div v-for="i in items" :key="i" class="state-loading__skeleton"></div>
    </div>
  </div>
</template>

<style scoped>
.state-loading {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 0;
}
.state-loading__row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.state-loading__spinner {
  width: 22px;
  height: 22px;
  border: 3px solid var(--color-primary-focus);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
.state-loading__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.state-loading__message {
  margin: 0;
  font-size: 13px;
}
.state-loading__skeletons {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}
.state-loading__skeleton {
  height: 96px;
  border-radius: var(--color-radius-md);
  background: linear-gradient(90deg, #eceef5 25%, #f6f7fb 45%, #eceef5 65%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>