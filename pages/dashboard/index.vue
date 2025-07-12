<template>
  <div class="dashboard-wrapper">
    <NuxtLayout>
      <Navbar class="dashboard-navbar" @logout="handleLogout" />
      <!-- Toast Bootstrap -->
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div
          id="liveToast"
          class="toast"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div class="toast-header toast-orange text-white">
            <strong class="me-auto">{{ t('notification') }}</strong>
            <button
              type="button"
              class="btn-close btn-close-white"
              data-bs-dismiss="toast"
              aria-label="Close"
            />
          </div>
          <div class="toast-body">{{ t('user') }}: {{ toastEmail || 'Sin email' }}</div>
        </div>
      </div>
      <!-- Fin Toast -->
      <div
        class="dashboard-content d-flex flex-column align-items-center justify-content-center min-vh-100"
      >
        <div class="container py-5">
          <div v-if="user" class="row justify-content-center">
            <div class="col-12 col-md-10 col-lg-8">
              <div class="card shadow-sm border-0">
                <div class="card-body p-4">
                  <div
                    class="d-flex align-items-center mb-4 flex-column flex-sm-row text-center text-sm-start"
                  >
                    <div
                      class="rounded-circle d-flex align-items-center justify-content-center mx-auto mx-sm-0"
                      style="width: 5rem; height: 5rem; background: transparent;"
                    >
                      <img
                        src="https://supernovaapps.com.mx/supernova-apps-isotipo-color.svg"
                        alt="Insignia"
                        style="width: 4.5rem; height: 4.5rem;"
                      >
                    </div>
                    <div class="ms-sm-3 mt-3 mt-sm-0">
                      <h2 class="mb-1" style="color: #fc6c4c">
                        {{ t('welcome') }}, {{ user?.email || t('user') }}
                      </h2>
                      <p class="text-muted mb-0">{{ user?.email }}</p>
                    </div>
                  </div>
                  <div class="row g-4 justify-content-center">
                    <div class="col-12 col-md-6 col-lg-4">
                      <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body">
                          <h5 class="card-title" style="color: #fc6c4c">{{ t('asana_login') }}</h5>
                          <button
                            class="btn btn-primary mt-3 w-100"
                            :disabled="isLinking"
                            @click="vincularAsana"
                          >
                            <span
                              v-if="isLinking"
                              class="spinner-border spinner-border-sm me-2"
                              role="status"
                            />
                            {{ isLinking ? t('loading') : t('link_asana_account') }}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/nav-bar.vue'
import { useDashboardController } from './dashboard-page.controller'
import { ref } from 'vue'

const { t, user, toastEmail, handleLogout } = useDashboardController()

const isLinking = ref(false)

const vincularAsana = async (): Promise<void> => {
  const config = useRuntimeConfig()
  const baseURL = config.public.NUXT_BASE_API_URL
  const currentUser = user.value
  if (currentUser && currentUser.id) {
    isLinking.value = true
    setTimeout(() => {
      window.location.href = `${baseURL}/asana/auth/${currentUser.id}`
    }, 300)
  } else {
    alert('No se encontró el ID del usuario.')
  }
}
</script>

<style lang="scss" scoped>
@import './dashboard-page.style.scss';
</style>
