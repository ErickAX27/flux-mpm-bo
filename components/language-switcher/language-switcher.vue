<template>
  <div class="language-switcher">
    <label for="language-select">{{ $t('language_selection') }}:</label>
    <select id="language-select" v-model="currentLocale" @change="onChange">
      <option v-for="availableLocale in availableLocales" :key="availableLocale.code" :value="availableLocale.code">
        {{ availableLocale.name }}
      </option>
    </select>
  </div>
</template>

<script lang="ts">
import controller from './language-switcher.controller'
export default controller
</script>
