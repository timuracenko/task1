<script setup lang="ts">
useSeoMeta({
  title: 'Вход — WorkFlow'
})

definePageMeta({
  layout: 'auth'
})

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Заполните все поля'
    return
  }
  loading.value = true
  await new Promise((r) => setTimeout(r, 700))
  loading.value = false
  await navigateTo('/dashboard')
}
</script>

<template>
  <form class="login" @submit.prevent="submit">
    <h1 class="login__title">Вход в аккаунт</h1>
    <p class="login__subtitle text-secondary">Введите свои данные для входа в WorkFlow</p>

    <div class="login__fields">
      <UiInput
        v-model="email"
        name="email"
        label="Электронная почта"
        type="email"
        placeholder="name@workflow.ru"
        autocomplete="email"
        required
      />
      <UiInput
        v-model="password"
        name="password"
        label="Пароль"
        type="password"
        placeholder="••••••••"
        autocomplete="current-password"
        required
      />
    </div>

    <Transition name="fade">
      <p v-if="error" class="login__error text-danger" role="alert">{{ error }}</p>
    </Transition>

    <UiButton type="submit" class="login__submit" :loading="loading">
      {{ loading ? 'Входим…' : 'Войти' }}
    </UiButton>

    <p class="login__hint text-muted">
      Демо-режим: заполните любые данные и нажмите «Войти».
    </p>
  </form>
</template>

<style scoped>
.login__title {
  margin: 0 0 6px;
  font-size: 22px;
}
.login__subtitle {
  margin: 0 0 24px;
  font-size: 14px;
}
.login__fields {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.login__error {
  margin: 12px 0 0;
  font-size: 13px;
  font-weight: 500;
}
.login__submit {
  width: 100%;
  margin-top: 20px;
}
.login__hint {
  margin: 16px 0 0;
  font-size: 12px;
  text-align: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>