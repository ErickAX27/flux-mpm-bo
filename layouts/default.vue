<template>
  <div class="layout-wrapper">
    <LoadingPage v-if="isLoading" />
    <div class="page-wrapper" :style="isLoading ? 'pointer-events:none;filter:blur(2px);' : ''">
      <slot />
    </div>
    <TaskTimer />
  </div>
</template>

<script setup>
import LoadingPage from '@/components/loading-page.vue'
import TaskTimer from '~/components/task-timer.vue'
import { useGlobalLoading } from '@/composables/use-global-loading'
const { isLoading } = useGlobalLoading()
</script>

<style lang="scss">
@use './default-theme.style';
</style>
