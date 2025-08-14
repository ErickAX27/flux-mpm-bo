import { ProjectEntity } from '../../domain/entities/project.entity'
import type { GetProjectByIdPort } from '../../domain/ports/project.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('projects')

/**
 * Repositorio para obtener un proyecto por ID desde la API
 * @implements {GetProjectByIdPort}
 */
export class GetProjectByIdRepository implements GetProjectByIdPort {
  /**
   * Obtiene un proyecto por ID enviando una solicitud GET a la API
   * @param {number} id ID del proyecto a obtener
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async getProjectById(id: number): Promise<ProjectEntity> {
    try {
      const response = await api.get(`/${id}`)
      const {
        name,
        photo,
        description,
        status,
        personId,
        categoryId,
        deletedAt,
        createdAt,
        updatedAt,
        code,
        uuid,
        userId,
        projectGid,
        teamGid,
        webhookOn,
        autoSync,
        preferredGroupId
      } = response.data
      return new ProjectEntity(
        id,
        name,
        photo,
        description,
        status,
        personId,
        categoryId,
        deletedAt,
        createdAt,
        updatedAt,
        code,
        uuid,
        userId,
        projectGid,
        teamGid,
        webhookOn,
        autoSync,
        preferredGroupId
      )
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }
}
