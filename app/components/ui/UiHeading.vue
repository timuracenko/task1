<script setup lang="ts">
defineProps<{
  level?: 1 | 2 | 3 | 4
}>()
</script>

<template>
  <component :is="`h${level ?? 2}`" class="heading"><slot /></component>
</template>

<style scoped>
.heading {
  margin: 0;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.3;
}
h1.heading {
  font-size: 24px;
}
h2.heading {
  font-size: 20px;
}
h3.heading {
  font-size: 16px;
}
h4.heading {
  font-size: 14px;
}

@media (max-width: 767px) {
  h1.heading {
    font-size: 20px;
  }
  h2.heading {
    font-size: 17px;
  }
}
</style>