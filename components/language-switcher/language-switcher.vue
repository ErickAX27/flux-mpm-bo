<template>
  <div class="language-switcher">
    <label for="language-select">{{ t('language_selection') }}:</label>
    <select id="language-select" v-model="currentLocale" @change="onChange">
      <option v-for="availableLocale in availableLocales" :key="availableLocale.code" :value="availableLocale.code">
        {{ availableLocale.name }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, computed } from 'vue'

const { t, locale, locales, setLocale } = useI18n()
const currentLocale = ref(locale.value)
const availableLocales = computed(() => {
  return locales.value.map(l => ({
    code: l.code,
    name: l.name
  }))
})

const onChange = (): void => {
  setLocale(currentLocale.value)
}
</script>
