import { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { CreateDeveloperPort } from '../../domain/ports/developer.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('developers')

/**
 * Repositorio para crear desarrolladores en la API
 * @implements {CreateDeveloperPort}
 */
export class CreateDeveloperRepository implements CreateDeveloperPort {
  /**
   * Crea un nuevo desarrollador en el sistema
   * @param {Omit<DeveloperEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>} developer - Datos del desarrollador a crear
   * @returns {Promise<DeveloperEntity>} El desarrollador creado con todos sus datos
   */
  async createDeveloper(
    developer: Omit<DeveloperEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>
  ): Promise<DeveloperEntity> {
    const response = await api.post('', {
      ...developer,
      developmentCategoryId: developer.developmentCategoryId,
      workspaceId: developer.workspaceId
    })
    const {
      id,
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
      id,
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
  }
}
