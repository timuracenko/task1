<script setup lang="ts">
import { useRequests } from '~/composables/useRequests'

useSeoMeta({
  title: 'Профиль — WorkFlow'
})

const { requests } = useRequests()

const profile = {
  name: 'Анна Смирнова',
  email: 'a.smirnova@workflow.ru',
  role: 'Администратор',
  department: 'Разработка',
  avatarColor: '#6366f1'
}

const stats = computed(() => [
  { label: 'Заявок в работе', value: requests.value.filter((r) => r.status === 'in_progress').length },
  { label: 'Открыто заявок', value: requests.value.filter((r) => r.status === 'open').length },
  { label: 'Всего заявок', value: requests.value.length }
])

const recentRequests = computed(() =>
  [...requests.value]
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 5)
)
</script>

<template>
  <section class="profile">
    <div class="profile__head">
      <UiAvatar :name="profile.name" :color="profile.avatarColor" size="lg" />
      <div>
        <h2 class="profile__name">{{ profile.name }}</h2>
        <p class="profile__role text-secondary">{{ profile.role }} · {{ profile.department }}</p>
        <p class="profile__email text-muted">{{ profile.email }}</p>
      </div>
      <div class="profile__head-actions">
        <UiButton variant="secondary" size="sm">Редактировать</UiButton>
      </div>
    </div>

    <div class="profile__stats">
      <div v-for="s in stats" :key="s.label" class="profile__stat">
        <span class="profile__stat-value">{{ s.value }}</span>
        <span class="profile__stat-label">{{ s.label }}</span>
      </div>
    </div>

    <UiCard class="profile__recent">
      <h3 class="profile__subhead">Последняя активность</h3>
      <ul class="recent-list">
        <li v-for="r in recentRequests" :key="r.id" class="recent-list__item">
          <div class="recent-list__info">
            <NuxtLink :to="`/requests/${r.number}`" class="recent-list__title">{{ r.number }}</NuxtLink>
            <span class="recent-list__name">{{ r.title }}</span>
          </div>
          <UiBadge kind="status" :status="r.status" />
        </li>
      </ul>
    </UiCard>
  </section>
</template>

<style scoped>
.profile__head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}
.profile__head-actions {
  margin-left: auto;
}
.profile__name {
  margin: 0;
  font-size: 22px;
}
.profile__role {
  margin: 4px 0 0;
  font-size: 14px;
}
.profile__email {
  margin: 2px 0 0;
  font-size: 13px;
}
.profile__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.profile__stat {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--color-radius-md);
  padding: 18px;
  text-align: center;
}
.profile__stat-value {
  display: block;
  font-size: 26px;
  font-weight: 800;
  color: var(--color-primary);
}
.profile__stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
}
.profile__recent {
  padding: 20px;
}
.profile__subhead {
  margin: 0 0 16px;
  font-size: 16px;
}
.recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.recent-list__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
}
.recent-list__item:last-child {
  border-bottom: none;
}
.recent-list__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.recent-list__title {
  font-weight: 600;
  font-size: 14px;
}
.recent-list__name {
  font-size: 13px;
  color: var(--color-text-secondary);
}

@media (max-width: 767px) {
  .profile__head {
    flex-wrap: wrap;
  }
  .profile__head-actions {
    margin-left: 0;
    width: 100%;
    display: flex;
}
  .profile__stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .profile__stat {
    padding: 14px 8px;
  }
  .profile__stat-value {
    font-size: 20px;
  }
}
</style>