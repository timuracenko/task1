<script setup lang="ts">
const navigation = [
  { label: 'Дашборд', to: '/dashboard', icon: '📊' },
  { label: 'Заявки', to: '/requests', icon: '📋' },
  { label: 'Профиль', to: '/profile', icon: '👤' }
]

const { openModal } = useAppModal()
const route = useRoute()
const menuOpen = ref(false)

function pageTitle(): string {
  const t = route.meta?.pageTitle
  return typeof t === 'string' ? t : 'WorkFlow'
}

function isActive(to: string): boolean {
  if (to === '/dashboard') return route.path === '/dashboard' || route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <div class="app-shell">
    <a href="#main" class="skip-link">Перейти к содержимому</a>
    <aside class="sidebar" :class="{ 'sidebar--open': menuOpen }" aria-label="Основное меню">
      <div class="sidebar__head">
        <NuxtLink to="/dashboard" class="sidebar__brand-link" aria-label="На главную" @click="menuOpen = false">
          <span class="sidebar__logo">WF</span>
          <span class="sidebar__brand">WorkFlow</span>
        </NuxtLink>
        <button class="sidebar__close" aria-label="Закрыть меню" @click="menuOpen = false">×</button>
      </div>
      <nav class="sidebar__nav" aria-label="Навигация">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'nav-link--active': isActive(item.to) }"
          exact-active-class=""
          @click="menuOpen = false"
        >
          <span class="nav-link__icon" aria-hidden="true">{{ item.icon }}</span>
          {{ item.label }}
        </NuxtLink>
      </nav>
      <div class="sidebar__foot">
        <button class="sidebar__logout" @click="openModal({ title: 'Выход', message: 'Вы действительно хотите выйти из аккаунта?' })">
          Выйти
        </button>
      </div>
    </aside>

    <div v-if="menuOpen" class="sidebar-overlay" @click="menuOpen = false"></div>

    <div class="main-col">
      <header class="topbar">
        <button class="topbar__burger" aria-label="Открыть меню" @click="menuOpen = true">☰</button>
        <UiHeading class="topbar__title" :level="1">{{ pageTitle() }}</UiHeading>
        <div class="topbar__spacer"></div>
        <NuxtLink to="/dashboard" class="topbar__home" aria-label="На главную" title="На главную">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />
          </svg>
          <span class="sr-only">На главную</span>
        </NuxtLink>
        <span class="topbar__date">{{ new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) }}</span>
      </header>
      <main id="main" class="content">
        <slot />
      </main>
    </div>

    <AppGlobalModal />
  </div>
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: -999px;
  top: 0;
  background: var(--color-primary);
  color: #fff;
  padding: 8px 14px;
  border-radius: 0 0 8px 0;
  z-index: 100;
}
.skip-link:focus-visible {
  left: 0;
}

.app-shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: var(--sidebar-width);
  flex-shrink: 0;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  justify-content: space-between;
}

.sidebar__head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px;
}

.sidebar__logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--color-primary);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 13px;
}

.sidebar__brand {
  font-weight: 700;
  font-size: 17px;
}

.sidebar__brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  border-radius: 10px;
  padding: 6px 8px;
  margin-left: -8px;
  transition: background 0.15s, box-shadow 0.15s;
}
.sidebar__brand-link:hover {
  color: var(--color-text);
  background: #eef0fb;
}
.sidebar__brand-link .sidebar__logo:hover {
  background: var(--color-primary-hover);
}

.sidebar__close {
  display: none;
  margin-left: auto;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--color-text-muted);
  line-height: 1;
  padding: 4px;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 12px;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  color: var(--color-text-secondary);
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.nav-link:hover {
  background: #eef0fb;
  color: var(--color-primary);
}
.nav-link--active {
  background: #eef0fb;
  color: var(--color-primary);
  font-weight: 600;
}

.nav-link__icon {
  font-size: 16px;
}

.sidebar__foot {
  padding: 16px 12px;
}

.sidebar__logout {
  width: 100%;
  padding: 10px 12px;
  border: none;
  background: none;
  color: var(--color-text-muted);
  text-align: left;
  font-weight: 500;
  cursor: pointer;
  border-radius: 10px;
}
.sidebar__logout:hover {
  background: #fef2f2;
  color: var(--color-danger);
}

.sidebar__logout:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.main-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: var(--topbar-height);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 20;
}

.topbar__burger {
  display: none;
  background: none;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  width: 36px;
  height: 36px;
  font-size: 18px;
  cursor: pointer;
  color: var(--color-text);
}

.topbar__title {
  margin: 0;
  font-size: 18px;
}

.topbar__spacer {
  flex: 1;
}

.topbar__date {
  color: var(--color-text-muted);
  font-size: 13px;
}

.topbar__home {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-sm);
  color: var(--color-text-secondary);
  background: var(--color-surface);
  transition: color 0.15s, background 0.15s, border-color 0.15s;
}
.topbar__home:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--color-primary-focus);
}

.content {
  flex: 1;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 24px 40px;
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 767px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    transform: translateX(-100%);
    transition: transform 0.25s ease;
    z-index: 40;
    box-shadow: var(--shadow-md);
    width: 260px;
  }
  .sidebar--open {
    transform: translateX(0);
  }
  .sidebar__close {
    display: block;
  }
  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(28, 31, 43, 0.4);
    z-index: 30;
  }
  .topbar__burger {
    display: block;
  }
  .topbar {
    padding: 0 12px;
  }
  .topbar__date {
    display: none;
  }
  .topbar__title {
    font-size: 16px;
  }
  .content {
    padding: 16px 16px 32px;
  }
}

@media (min-width: 768px) and (max-width: 1279px) {
  .sidebar {
    width: 210px;
  }
  .topbar {
    padding: 0 16px;
  }
}
</style>