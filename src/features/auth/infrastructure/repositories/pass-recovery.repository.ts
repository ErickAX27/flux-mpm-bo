import axios from 'axios'
import type { PassRecoveryPort } from '../../domain/ports/auth.ports'

const api = axios.create({
  baseURL: 'http://localhost:3333/api/v1',
  headers: {
    contentType: 'application/json',
    accept: 'application/json'
  }
})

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
      await api.post('/auth/pass-recovery', { email })
    } catch (error) {
      throw error
    }
  }
} 
