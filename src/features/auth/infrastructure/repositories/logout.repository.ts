import axios from 'axios'
import type { LogoutPort } from '../../domain/ports/auth.ports'

const api = axios.create({
  baseURL: 'http://localhost:3333/api/v1',
  headers: {
    contentType: 'application/json',
    accept: 'application/json'
  }
})

api.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

/**
 * Repositorio específico para operaciones de cierre de sesión
 * Implementa la comunicación con la API para el cierre de sesión
 */
export class LogoutRepository implements LogoutPort {
  /**
   * Cierra la sesión del usuario actual mediante una llamada a la API
   * @returns {Promise<void>} Promesa que se resuelve cuando el cierre de sesión se completa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async logout(): Promise<void> {
    try {
      await api.delete('/auth/logout')
    } catch (error) {
      throw error
    }
  }
} 
