import type { PassRecoveryPort } from '../../domain/ports/auth.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('auth')

/**
 * Repositorio específico para operaciones de recuperación de contraseña
 * Implementa la comunicación con la API para la recuperación de contraseña
 */
export class PassRecoveryRepository implements PassRecoveryPort {
  /**
   * Envía una solicitud de recuperación de contraseña al correo electrónico especificado
   * @param {string} email - El correo electrónico del usuario que solicita la recuperación de contraseña
   * @returns {Promise<void>} Promesa que se resuelve cuando la solicitud se completa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async passRecovery(email: string): Promise<void> {
    try {
      await api.post('/password-recovery', { email })
    } catch (error) {
      throw error
    }
  }
}
