import type { VerifyAsanaEmailPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

/**
 * Repositorio para verificar email en Asana
 * @class VerifyAsanaEmailRepository
 * @implements {VerifyAsanaEmailPort}
 */
export class VerifyAsanaEmailRepository implements VerifyAsanaEmailPort {
  /**
   * Verifica si un email existe en Asana
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<{ exists: boolean; message: string }>} Resultado de la verificación
   */
  async verifyEmail(developerId: number): Promise<{ exists: boolean; message: string }> {
    try {
      const api = createAxiosInstance('developers')
      const response = await api.post(`/${developerId}/verify-email`)
      
      return response.data
    } catch (error: unknown) {
      console.error('Error verifying email in Asana:', error)
      const axiosError = error as { response?: { status?: number; data?: { message?: string } }; code?: string }
      console.error('Error response:', axiosError.response)
      console.error('Error status:', axiosError.response?.status)
      console.error('Error data:', axiosError.response?.data)
      
      // Si es un error de red o del servidor (no 2xx), lanzar error
      if (axiosError.response && axiosError.response.status && axiosError.response.status >= 400) {
        throw new Error(axiosError.response.data?.message || 'Error al verificar email en Asana')
      }
      
      // Si es un error de red, lanzar error genérico
      if (axiosError.code === 'NETWORK_ERROR' || axiosError.code === 'ECONNABORTED') {
        throw new Error('Error de conexión al verificar email en Asana')
      }
      
      // Para otros tipos de errores, lanzar el error original
      throw error
    }
  }
} 
