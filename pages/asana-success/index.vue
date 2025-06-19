<template>
  <div class="dashboard-wrapper">
    <NuxtLayout>
      <Navbar class="dashboard-navbar" />
      <div class="d-flex align-items-center justify-content-center min-vh-100 dashboard-content">
        <div class="text-center">
          <img
            src="/asana.svg"
            alt="Project Image"
            style="width: 50px; height: 50px; margin-bottom: 1rem"
          >
          <h1 class="mb-4" style="color: #27ae60">¡Vinculación con Asana exitosa!</h1>
          <p class="lead mb-4">Tu cuenta ha sido vinculada correctamente.</p>
          <NuxtLink to="/dashboard" class="btn btn-primary">Volver al Dashboard</NuxtLink>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
</script>

<style scoped>
@import './asana-success-page.style.scss';
.dashboard-content {
  padding-top: 7rem;
}
</style>
