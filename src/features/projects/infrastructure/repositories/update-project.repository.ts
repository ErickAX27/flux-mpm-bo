import { ProjectEntity } from '../../domain/entities/project.entity'
import type { UpdateProjectPort } from '../../domain/ports/project.ports'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('projects')

/**
 * Repositorio para actualizar proyectos en la API
 * @implements {UpdateProjectPort}
 */
export class UpdateProjectRepository implements UpdateProjectPort {
  /**
   * Actualiza un proyecto existente enviándolo a la API
   * @param {number} id ID del proyecto a actualizar
   * @param {Partial<Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>> & { workspaceId?: number }} data Datos a actualizar del proyecto
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto actualizado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  async updateProject(
    id: number,
    data: Partial<
      Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>
    > & { workspaceId?: number }
  ): Promise<ProjectEntity> {
    try {
      const response = await api.put(`/${id}`, { ...data, workspaceId: data.workspaceId })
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
        userId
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
        userId
      )
    } catch (error) {
      throw error // Propagar el error para que el controlador de la página lo maneje (toasts)
    }
  }

  /**
   *
   */
  async updateAutoSync(id: number, autoSync: number): Promise<{ id: number; autoSync: number }> {
    try {
      const response = await api.put(`/${id}/auto-sync`, { autoSync })
      return response.data
    } catch (error) {
      throw error
    }
  }
}
