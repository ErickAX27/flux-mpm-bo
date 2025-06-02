<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="row w-100 justify-content-center">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
        <div class="card shadow-lg border-0">
          <div class="card-body p-4">
            <div class="text-center mb-4">
              <h2 class="fw-bold" style="color: #FC6C4C;">{{t('login')}}</h2>
              <p class="text-muted">{{ t('welcome_back') }}</p>
            </div>
            <form @submit.prevent="login">
              <div class="mb-3">
                <input 
                  v-model="email" 
                  type="email" 
                  class="form-control form-control-lg" 
                  placeholder="Email"
                  required
                >
              </div>
              <div class="mb-3">
                <input 
                  v-model="password" 
                  type="password" 
                  class="form-control form-control-lg" 
                  placeholder="Contraseña o Password" 
                  required
                >
              </div>
              <button 
                type="submit" 
                class="btn btn-lg w-100 text-white mb-3" 
                style="background-color: #FC6C4C; border: none;"
              >
                {{ t('login') }}
              </button>
              <div class="text-center">
                <nuxt-link 
                  to="/recuperar" 
                  class="text-decoration-none" 
                  style="color: #FC6C4C;"
                >
                  {{ t('forget_password') }}
                </nuxt-link>
              </div>
              <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LoginPageController from '../login/login-page.controller.ts'
export default LoginPageController
</script>


<style lang="scss" scoped>
@import '../login/login-page.style.scss';

</style> 
