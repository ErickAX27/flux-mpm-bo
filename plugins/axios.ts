// plugins/axios.ts
import { defineNuxtPlugin } from '#app'
import axios from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const baseURL = config.public.NUXT_BASE_API_URL || 'http://localhost:3000/api'

  const axiosInstance = axios.create({
    baseURL,
    headers: {
      contentType: 'application/json',
      accept: 'application/json'
    }
  })

  // 2. Interceptor para agregar el token de autenticación
  axiosInstance.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  })

  // 3. Interceptor para manejar errores 401
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token')
          // Redirige al login usando el router de Nuxt
          navigateTo('/login')
        }
      }
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      axios: axiosInstance
    }
  }
})
