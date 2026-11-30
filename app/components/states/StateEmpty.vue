<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  actionLabel?: string
}>()

const emit = defineEmits<{
  (e: 'action'): void
}>()
</script>

<template>
  <div class="state">
    <div class="state__icon state__icon--empty" aria-hidden="true">∅</div>
    <h3 class="state__title">{{ title ?? 'Ничего не найдено' }}</h3>
    <p class="state__message text-secondary">{{ message ?? 'По заданным условиям заявок нет. Измените фильтры.' }}</p>
    <UiButton v-if="actionLabel" variant="secondary" size="sm" class="state__action" @click="emit('action')">
      {{ actionLabel }}
    </UiButton>
  </div>
</template>

<style scoped>
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 48px 20px;
}
.state__icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 6px;
}
.state__icon--empty {
  background: #eef0fb;
  color: var(--color-primary);
}
.state__title {
  margin: 0;
  font-size: 16px;
}
.state__message {
  margin: 0;
  max-width: 360px;
  font-size: 14px;
}
.state__action {
  margin-top: 8px;
}
</style>