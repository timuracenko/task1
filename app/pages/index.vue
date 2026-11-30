<script setup lang="ts">
useSeoMeta({
  title: 'WorkFlow — управление заявками'
})

const layout = 'auth'
</script>

<template>
  <div class="landing">
    <h1 class="landing__title">WorkFlow</h1>
    <p class="landing__lead text-secondary">
      Рабочее пространство для управления заявками команды.
    </p>
    <div class="landing__actions">
      <NuxtLink to="/login" class="landing__btn landing__btn--primary">Войти</NuxtLink>
      <NuxtLink to="/requests" class="landing__btn landing__btn--ghost">Открыть заявки</NuxtLink>
    </div>
    <p class="landing__features text-muted">
      Список заявок · Детали с timeline · Фильтры по статусу и приоритету
    </p>
  </div>
</template>

<style scoped>
.landing {
  text-align: center;
  padding: 20px 0;
}
.landing__title {
  margin: 0 0 8px;
  font-size: 32px;
  font-weight: 800;
  color: var(--color-primary);
}
.landing__lead {
  margin: 0 0 24px;
  font-size: 16px;
}
.landing__actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
.landing__btn {
  padding: 11px 22px;
  border-radius: var(--color-radius-sm);
  font-weight: 600;
  font-size: 14px;
  transition: background 0.15s, transform 0.05s;
}
.landing__btn:active {
  transform: translateY(1px);
}
.landing__btn--primary {
  background: var(--color-primary);
  color: #fff;
}
.landing__btn--primary:hover {
  background: var(--color-primary-hover);
  color: #fff;
}
.landing__btn--ghost {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
}
.landing__btn--ghost:hover {
  background: #f0f1f8;
  color: var(--color-text);
}
.landing__features {
  margin: 28px 0 0;
  font-size: 13px;
}
</style>