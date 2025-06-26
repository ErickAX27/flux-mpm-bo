import { ObjectiveEntity } from '@/src/features/objectives/domain/entities/objective.entity'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import type { AxiosInstance } from 'axios'

/**
 * Type guard para errores de Axios con status
 */
function isAxiosErrorWithStatus(error: unknown): error is { response: { status: number } } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as { response?: unknown }).response === 'object' &&
    (error as { response?: unknown }).response !== null &&
    'status' in (error as { response: { status?: unknown } }).response &&
    typeof (error as { response: { status?: unknown } }).response.status === 'number'
  )
}

/**
 * Controlador para la página de objetivos
 * Coordina todas las operaciones CRUD y la comunicación con la API para los objetivos
 * @class ObjectivesPageController
 */
export class ObjectivesPageController {
  private readonly api: AxiosInstance

  constructor() {
    this.api = createAxiosInstance('objectives')
  }

  /**
   * Obtiene la lista de objetivos con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @returns {Promise<{ data: ObjectiveEntity[]; total: number; }>} Objetivos y total
   */
  async getObjectives(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: ObjectiveEntity[]; total: number }> {
    const params: Record<string, string | number> = { page, limit }
    if (search) params.search = search

    const response = await this.api.get('', { params })
    return { data: response.data, total: parseInt(response.headers['x-total-count']) }
  }

  /**
   * Crea un nuevo objetivo
   * @param {Omit<ObjectiveEntity, 'id'>} data Datos del objetivo a crear
   * @returns {Promise<ObjectiveEntity>} Objetivo creado
   */
  async createObjective(data: Omit<ObjectiveEntity, 'id'>): Promise<ObjectiveEntity> {
    const response = await this.api.post('', data)
    const { id, projectId, name, objective, code, deletedAt, createdAt, updatedAt } = response.data
    return new ObjectiveEntity(
      id,
      projectId,
      name,
      objective,
      code,
      deletedAt,
      createdAt,
      updatedAt
    )
  }

  /**
   * Actualiza un objetivo existente
   * @param {number} id ID del objetivo a actualizar
   * @param {Partial<Omit<ObjectiveEntity, 'id'>>} data Datos a actualizar
   * @returns {Promise<ObjectiveEntity>} Objetivo actualizado
   */
  async updateObjective(
    id: number,
    data: Partial<Omit<ObjectiveEntity, 'id'>>
  ): Promise<ObjectiveEntity> {
    const response = await this.api.put(`/${id}`, data)
    const { projectId, name, objective, code, deletedAt, createdAt, updatedAt } = response.data
    return new ObjectiveEntity(
      id,
      projectId,
      name,
      objective,
      code,
      deletedAt,
      createdAt,
      updatedAt
    )
  }

  /**
   * Elimina un objetivo por ID
   * @param {number} id ID del objetivo a eliminar
   * @returns {Promise<void>}
   */
  async deleteObjective(id: number): Promise<void> {
    await this.api.delete(`/${id}`)
  }

  /**
   * Sincroniza el proyecto con Asana
   * @param {number} projectId
   * @returns {Promise<number>} Código de respuesta HTTP
   */
  async asanaSyncProject(projectId: number): Promise<number> {
    const projectsApi = createAxiosInstance('projects')
    try {
      const response = await projectsApi.post(`/${projectId}/asana-sync`)
      return response.status
    } catch (error: unknown) {
      if (isAxiosErrorWithStatus(error)) {
        return error.response.status
      }
      throw error
    }
  }
}
