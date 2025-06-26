import type { GetAsanaAccountPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

/**
 * Repositorio para obtener cuenta de Asana
 * @class GetAsanaAccountRepository
 * @implements {GetAsanaAccountPort}
 */
export class GetAsanaAccountRepository implements GetAsanaAccountPort {
  /**
   * Obtiene la cuenta de Asana para un desarrollador
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<void>} Solo realiza la acción, el frontend hará fetch después
   */
  async getAsanaAccount(developerId: number): Promise<void> {
    try {
      const api = createAxiosInstance('developers')
      await api.post(`/${developerId}/asana-get-account`)
      return
    } catch (error: unknown) {
      console.error('Error getting Asana account:', error)
      const axiosError = error as { response?: { status?: number; data?: { message?: string } }; code?: string }
      console.error('Error response:', axiosError.response)
      console.error('Error status:', axiosError.response?.status)
      console.error('Error data:', axiosError.response?.data)
      
      if (axiosError.response && axiosError.response.status && axiosError.response.status >= 400) {
        throw new Error(axiosError.response.data?.message || 'Error al obtener cuenta de Asana')
      }
      if (axiosError.code === 'NETWORK_ERROR' || axiosError.code === 'ECONNABORTED') {
        throw new Error('Error de conexión al obtener cuenta de Asana')
      }
      throw error
    }
  }

  /**
   * Obtiene la lista de usuarios del workspace de Asana
   * @returns {Promise<{ users: { gid: string; name: string; resourceType: string }[]; message: string }>} Lista de usuarios
   */
  async getWorkspaceUsers(): Promise<{ users: { gid: string; name: string; resourceType: string }[]; message: string }> {
    try {
      const api = createAxiosInstance('developers')
      const response = await api.get('/asana-workspace-users')
      const data = response.data as { users: { gid: string; name: string; resourceType: string }[]; message: string }
      
      // Mapear resource_type a resourceType para mantener consistencia con camelCase
      return {
        users: data.users.map(user => ({
          gid: user.gid,
          name: user.name,
          resourceType: user.resourceType
        })),
        message: data.message
      }
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } }
      throw new Error(axiosError.response?.data?.message || 'Error al obtener usuarios de Asana')
    }
  }

  /**
   * Asigna un GID de Asana a un developer
   * @param {number} developerId ID del desarrollador
   * @param {string} asanaGid GID de Asana a asignar
   * @returns {Promise<void>}
   */
  async assignGid(developerId: number, asanaGid: string): Promise<void> {
    try {
      const api = createAxiosInstance('developers')
      await api.post(`/${developerId}/asana-assign-gid`, { asanaGid })
      return
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } }
      throw new Error(axiosError.response?.data?.message || 'Error al asignar GID de Asana')
    }
  }
} 
