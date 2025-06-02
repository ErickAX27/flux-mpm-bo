<template>
  <div>
    <!-- Redirección automática, no se muestra contenido -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

const router = useRouter()

onMounted(() => {
  router.replace('/login')
})
</script>

<style lang="scss">
@use './themes/index-light.theme';
@use './themes/index-dark.theme';
</style>

<style lang="scss" scoped>
@use './index.style.scss';
</style>
