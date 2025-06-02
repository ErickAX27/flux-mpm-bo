<template>
  <nav class="navbar">
    <div class="dropdown user-dropdown">
      <button
        id="userDropdown"
        class="btn user-btn rounded-circle d-flex align-items-center justify-content-center"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <span class="user-initial">{{ userInitial }}</span>
      </button>
      <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
        <li>
          <button class="dropdown-item">{{ t('profile') }}</button>
        </li>
        <li><hr class="dropdown-divider"></li>
        <li>
          <button class="dropdown-item text-danger" @click="$emit('logout')">{{ t('logout') }}</button>
        </li>
      </ul>
    </div>
    <div class="dropdown ajustes-dropdown">
      <button
        id="ajustesDropdown"
        class="btn btn-secondary dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {{ t('settings') }}
      </button>
      <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="ajustesDropdown" style="min-width: 220px;">
        <li class="px-3 py-2">
          <LanguageSwitcher />
        </li>
        <li><hr class="dropdown-divider"></li>
        <li class="px-3 py-2">
          <div class="d-flex flex-column gap-2">
            <button class="btn w-100" :class="{'btn-dark': currentTheme === 'dark', 'btn-outline-dark': currentTheme !== 'dark'}" @click="changeTheme('dark')">🌙 Oscuro</button>
            <button class="btn w-100" :class="{'btn-light': currentTheme === 'light', 'btn-outline-light': currentTheme !== 'light'}" @click="changeTheme('light')">☀️ Claro</button>
            <button class="btn w-100" :class="{'btn-secondary': currentTheme === 'system', 'btn-outline-secondary': currentTheme !== 'system'}" @click="changeTheme('system')">🖥️ Sistema</button>
          </div>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import LanguageSwitcher from '@/components/language-switcher/language-switcher.vue'
import { setTheme, getCurrentTheme } from '@/src/shared/domain/styles/theme-switcher'
import { useI18n } from 'vue-i18n'
import { ref, computed, onMounted } from 'vue'
import { MeController } from '@/src/features/auth/infrastructure/controllers/me.controller'

defineOptions({
 
})

defineEmits<{
  (e: 'logout'): void
}>()

const { t } = useI18n()
const meController = new MeController()
const email = ref('')

onMounted(async () => {
  try {
    const currentUser = await meController.getCurrentUser()
    if (currentUser?.props?.user?.email) {
      email.value = currentUser.props.user.email
    }
  } catch (error) {
    console.error('Error al obtener usuario:', error)
  }
})

const userInitial = computed(() => email.value ? email.value.charAt(0).toUpperCase() : 'U')

const currentTheme = ref(import.meta.client ? getCurrentTheme() : 'light')
const changeTheme = (theme: string): void => {
  if (import.meta.client) {
    setTheme(theme)
    currentTheme.value = getCurrentTheme()
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  align-items: center;
  padding: 1rem 2rem;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  z-index: 3000;
  min-height: 64px;
  box-sizing: border-box;
}
.ajustes-dropdown {
  margin-left: 1rem;
}
.user-dropdown {
  margin-right: 1rem;
}
.user-btn {
  width: 40px;
  height: 40px;
  background: #FC6C4C;
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
  border: none;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}
.user-initial {
  color: #fff;
  font-weight: bold;
  font-size: 1.2rem;
}
</style> 
