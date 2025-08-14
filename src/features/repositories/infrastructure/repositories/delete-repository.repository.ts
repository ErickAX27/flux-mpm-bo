import type { DeleteRepositoryPort } from '../../domain/ports/repository.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('repositories')

/**
 * Repositorio para eliminar repositorios en la API
 * @implements {DeleteRepositoryPort}
 */
export class DeleteRepositoryRepository implements DeleteRepositoryPort {
  /**
   * Elimina un repositorio
   * @param {number} id - ID del repositorio a eliminar
   * @returns {Promise<void>}
   */
  async deleteRepository(id: number): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      console.error('Error deleting repository:', error)
      throw error
    }
  }
} 
