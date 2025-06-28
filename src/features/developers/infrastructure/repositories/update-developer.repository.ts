import { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { UpdateDeveloperPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('developers')

/**
 * Repositorio para actualizar desarrolladores en la API
 * @implements {UpdateDeveloperPort}
 */
export class UpdateDeveloperRepository implements UpdateDeveloperPort {
  /**
   * Actualiza un desarrollador existente
   * @param {number} id - ID del desarrollador a actualizar
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} developerData - Datos actualizados del desarrollador
   * @returns {Promise<DeveloperEntity>} El desarrollador actualizado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async updateDeveloper(
    id: number,
    developerData: Partial<Omit<DeveloperEntity, 'id'>>
  ): Promise<DeveloperEntity> {
    try {
      const response = await api.put(`/${id}`, {
        ...developerData,
        developmentCategoryId: developerData.developmentCategoryId,
        workspaceId: developerData.workspaceId
      })
      const {
        id: devId,
        personId,
        asanaId,
        gitlabId,
        developmentCategoryId,
        asanaAccountGid,
        workspaceId,
        deletedAt,
        createdAt,
        updatedAt
      } = response.data
      return new DeveloperEntity(
        devId,
        personId,
        asanaId,
        gitlabId,
        developmentCategoryId,
        asanaAccountGid,
        workspaceId,
        deletedAt,
        createdAt,
        updatedAt
      )
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
