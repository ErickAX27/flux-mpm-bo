<template>
  <div class="dashboard-wrapper">
    <NuxtLayout>
      <Navbar class="dashboard-navbar" />
      <div class="d-flex align-items-center justify-content-center min-vh-100 dashboard-content">
        <div class="text-center">
          <i class="bi bi-gitlab" />
          <h1 class="mb-4 text-danger" style="">{{ t('gitlab_link_error') }}</h1>
          <p class="lead mb-4 text-danger">{{ t('link_error') }}</p>
          <NuxtLink to="/gitlab" class="btn btn-primary">{{ t('back_to_control_pannel') }}</NuxtLink>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style scoped>
@import './gitlab-auth-failure-page.style.scss';
.dashboard-content {
  padding-top: 7rem;
}
</style>
