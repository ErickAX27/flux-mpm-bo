<template>
  <div class="layout-wrapper">
    <div class="header">
      <language-switcher />

      <button @click="toggleThemeHandler">
        Cambiar tema
      </button>
    </div>

    <div class="page-wrapper">
      <slot />
    </div>
  </div>
</template>

<script>
import controller from './default-theme.controller'
export default controller
</script>

<style lang="scss">
@use './default-theme.style';
</style>
