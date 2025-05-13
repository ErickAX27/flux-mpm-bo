<template>
  <div>
    <i18n-initializer />
    <NuxtRouteAnnouncer />
    <!--  -->
    <NuxtPage translate="no" />
  </div>
</template>

<script lang="ts">
import controller from './app.controller'
export default controller
</script>

<style lang="scss">
@use './app.style.scss';
</style>
