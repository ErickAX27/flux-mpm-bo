import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'
import type { AxiosError } from 'axios'
import { AuthEntity } from '../../domain/entities/auth.entity'
import type { IAuth } from '../../domain/types/auth.interface'

const api = createAxiosInstance('auth')

interface ApiErrorResponse {
  message?: string;
}

/**
 * Repositorio para obtener información del usuario autenticado
 */
export class MeRepository {
  /**
   * Obtiene la información del usuario autenticado
   * @returns {Promise<AuthEntity | null>} Datos del usuario
   * @throws {Error} Si hay un error al obtener los datos del usuario
   */
  async getCurrentUser(): Promise<AuthEntity | null> {
    try {
      const response = await api.get('/me')
      if (response.data && response.data.properties && response.data.properties.authState) {
        return new AuthEntity(response.data.properties.authState as IAuth)
      } else {
        return null
      }
    } catch (err) {
      const axiosError = err as AxiosError
      if (axiosError.response && axiosError.response.status === 401) {
        // Manejar el caso de no autenticado, devolver null o lanzar un error específico
        return null
      }
      const errorData = axiosError.response?.data as ApiErrorResponse
      throw new Error(errorData.message || 'Error al obtener datos del usuario')
    }
  }
}
