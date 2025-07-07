import { ProjectEntity } from '../../domain/entities/project.entity'
import type { CreateProjectPort } from '../../domain/ports/project.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('projects')

/**
 * Repositorio para crear proyectos en la API
 * @implements {CreateProjectPort}
 */
export class CreateProjectRepository implements CreateProjectPort {
  /**
   * Crea un nuevo proyecto enviándolo a la API
   * @param {Omit<ProjectEntity, 'id'> & { workspaceId?: number }} data El proyecto a crear
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto creado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async createProject(
    data: Omit<ProjectEntity, 'id'> & { workspaceId?: number }
  ): Promise<ProjectEntity> {
    try {
      const response = await api.post('', { ...data, workspaceId: data.workspaceId })
      const {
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
        projectGid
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
        projectGid
      )
    } catch (error) {
      throw error
    }
  }
}
