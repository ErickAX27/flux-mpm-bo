import { ObjectiveEntity } from '../../domain/entities/objective.entity'
import type { ObjectiveRepository } from '../../domain/repositories/objective.repository'
import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'
import type { AxiosError } from 'axios'

const api = createAxiosInstance('objectives')

interface ObjectiveResponse {
  id: number;
  projectId: number;
  name: string;
  objective: string;
  code: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Implementación del repositorio de objetivos que utiliza una API REST
 * @implements {ObjectiveRepository}
 */
export class ObjectiveApiRepository implements ObjectiveRepository {
  /**
   * Crea un nuevo objetivo en el sistema
   * @param {Omit<ObjectiveEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>} objective - Datos del objetivo a crear
   * @returns {Promise<ObjectiveEntity>} El objetivo creado con todos sus datos
   */
  async createObjective(
    objective: Omit<ObjectiveEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>
  ): Promise<ObjectiveEntity> {
    const response = await api.post('', objective)
    const {
      id,
      projectId,
      name,
      objective: objDesc,
      code,
      deletedAt,
      createdAt,
      updatedAt
    } = response.data as ObjectiveResponse
    return new ObjectiveEntity(id, projectId, name, objDesc, code, deletedAt, createdAt, updatedAt)
  }

  /**
   * Obtiene un objetivo específico por su ID
   * @param {number} id - ID del objetivo a buscar
   * @returns {Promise<ObjectiveEntity | null>} El objetivo encontrado o null si no existe
   */
  async getObjectiveById(id: number): Promise<ObjectiveEntity | null> {
    try {
      const response = await api.get(`/${id}`)
      const {
        id: objId,
        projectId,
        name,
        objective,
        code,
        deletedAt,
        createdAt,
        updatedAt
      } = response.data as ObjectiveResponse
      return new ObjectiveEntity(
        objId,
        projectId,
        name,
        objective,
        code,
        deletedAt,
        createdAt,
        updatedAt
      )
    } catch (error) {
      const axiosError = error as AxiosError
      if (axiosError.response?.status === 404) {
        return null
      }
      throw error
    }
  }

  /**
   * Obtiene todos los objetivos asociados a un proyecto específico
   * @param {number} projectId - ID del proyecto
   * @returns {Promise<ObjectiveEntity[]>} Lista de objetivos del proyecto
   */
  async getObjectivesByProjectId(projectId: number): Promise<ObjectiveEntity[]> {
    const response = await api.get('', { params: { projectId } })
    return (response.data as ObjectiveResponse[]).map(
      (objective) =>
        new ObjectiveEntity(
          objective.id,
          objective.projectId,
          objective.name,
          objective.objective,
          objective.code,
          objective.deletedAt,
          objective.createdAt,
          objective.updatedAt
        )
    )
  }

  /**
   * Actualiza un objetivo existente
   * @param {number} id - ID del objetivo a actualizar
   * @param {Partial<Omit<ObjectiveEntity, 'id'>>} objectiveData - Datos actualizados del objetivo
   * @returns {Promise<ObjectiveEntity>} El objetivo actualizado
   */
  async updateObjective(
    id: number,
    objectiveData: Partial<Omit<ObjectiveEntity, 'id'>>
  ): Promise<ObjectiveEntity> {
    try {
      const response = await api.put(`/${id}`, objectiveData)
      const {
        id: objId,
        projectId,
        name,
        objective,
        code,
        deletedAt,
        createdAt,
        updatedAt
      } = response.data as ObjectiveResponse
      return new ObjectiveEntity(
        objId,
        projectId,
        name,
        objective,
        code,
        deletedAt,
        createdAt,
        updatedAt
      )
    } catch (error) {
      throw error
    }
  }

  /**
   * Elimina un objetivo del sistema
   * @param {number} id - ID del objetivo a eliminar
   * @returns {Promise<void>}
   */
  async deleteObjective(id: number): Promise<void> {
    await api.delete(`/${id}`)
  }
}
