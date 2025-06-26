import axios, { type AxiosInstance } from 'axios'

const config = useRuntimeConfig()
const baseURL = config.public.NUXT_BASE_API_URL

/**
 * Crea una instancia de Axios con la configuración base
 * @param {string} resource - Recurso de la API
 * @returns {AxiosInstance} Instancia configurada de Axios
 */
export const createAxiosInstance = (resource: string): AxiosInstance => {
  const instance = axios.create({
    baseURL: `${baseURL}/${resource}`,
    headers: {
      contentType: 'application/json',
      accept: 'application/json',
      // eslint-disable-next-line @typescript-eslint/naming-convention
      'ngrok-skip-browser-warning': 'any-value'
    }
  })

  // Interceptor para agregar el token de autenticación
  instance.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  })

  // Interceptor para manejar errores 401
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token')
          window.location.href = '/login'
        }
      }
      return Promise.reject(error)
    }
  )

  return instance
}
