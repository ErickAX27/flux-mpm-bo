<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="row w-100 justify-content-center">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
        <div class="card shadow-lg border-0">
          <div class="card-body p-4">
            <div class="text-center mb-4">
              <h2 class="fw-bold" style="color: #FC6C4C;">{{ t('password_recovery') }}</h2>
              <p class="text-muted">{{ t('insert_email') }}</p>
            </div>
            <form @submit.prevent="requestPassRecovery">
              <div class="mb-3">
                <input 
                  v-model="email" 
                  type="email" 
                  class="form-control form-control-lg" 
                  placeholder="email" 
                  required
                >
              </div>
              <button 
                type="submit" 
                class="btn btn-lg w-100 text-white mb-3" 
                style="background-color: #FC6C4C; border: none;"
              >
                {{ t('password_recovery') }}
              </button>
              <div v-if="success" class="alert alert-success mt-3">{{ success }}</div>
              <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>
              <div class="text-center">
                <nuxt-link 
                  to="/login" 
                  class="text-decoration-none" 
                  style="color: #FC6C4C;"
                >
                  login
                </nuxt-link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRecuperarController } from './recuperar-page.controller'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const { email, error, success, requestPassRecovery } = useRecuperarController()
</script>

<style lang="scss" scoped>
@import './recuperar-page.style.scss';
</style> 
