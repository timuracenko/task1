<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <div class="public-layout">
    <header class="public-layout__header">
      <div class="container public-layout__header-inner">
        <div class="brand">
          <span class="brand__logo">WF</span>
          <span class="brand__name">WorkFlow</span>
        </div>
        <span class="public-layout__tag">{{ subtitle }}</span>
      </div>
    </header>
    <main class="public-layout__main">
      <section class="public-layout__card" aria-label="Аутентификация">
        <component :is="'div'">
          <slot />
        </component>
      </section>
    </main>
  </div>
</template>

<style scoped>
.public-layout {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef0fb 0%, #f6f7fb 55%, #e8f0fe 100%);
  display: flex;
  flex-direction: column;
}

.public-layout__header {
  padding: 20px 0;
}

.public-layout__header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand__logo {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 14px;
}

.brand__name {
  font-weight: 700;
  font-size: 18px;
}

.public-layout__tag {
  color: var(--color-text-muted);
  font-size: 14px;
}

.public-layout__main {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 24px 16px;
}

.public-layout__card {
  width: 100%;
  max-width: 420px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-lg);
  box-shadow: var(--shadow-md);
  padding: 32px;
}

@media (max-width: 767px) {
  .public-layout__card {
    padding: 24px 20px;
  }
  .public-layout__tag {
    display: none;
  }
}
</style>