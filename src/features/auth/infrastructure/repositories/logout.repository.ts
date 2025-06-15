import type { LogoutPort } from '../../domain/ports/auth.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('auth')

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
      await api.delete('/logout')
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token')
      }
    } catch (error) {
      throw error
    }
  }
}
