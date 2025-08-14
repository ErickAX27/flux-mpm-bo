import { ReadDeveloperController } from '@/src/features/developers/infrastructure/controllers/read-developer.controller'
import { CreateDeveloperController } from '@/src/features/developers/infrastructure/controllers/create-developer.controller'
import { UpdateDeveloperController } from '@/src/features/developers/infrastructure/controllers/update-developer.controller'
import { DeleteDeveloperController } from '@/src/features/developers/infrastructure/controllers/delete-developer.controller'
import { VerifyAsanaEmailController } from '@/src/features/developers/infrastructure/controllers/verify-asana-email.controller'
import { GetAsanaAccountController } from '@/src/features/developers/infrastructure/controllers/get-asana-account.controller'
import type { DeveloperEntity } from '@/src/features/developers/domain/entities/developer.entity'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import { DevelopmentCategoryEntity } from '@/src/features/developers/domain/entities/development-category.entity'

/**
 * Controlador para la página de desarrolladores
 * Coordina todas las operaciones CRUD y la comunicación con la API
 * @class DevelopersPageController
 */
export class DevelopersPageController {
  private readonly readController: ReadDeveloperController
  private readonly createController: CreateDeveloperController
  private readonly updateController: UpdateDeveloperController
  private readonly deleteController: DeleteDeveloperController
  private readonly verifyAsanaEmailController: VerifyAsanaEmailController
  private readonly getAsanaAccountController: GetAsanaAccountController

  constructor() {
    this.readController = new ReadDeveloperController()
    this.createController = new CreateDeveloperController()
    this.updateController = new UpdateDeveloperController()
    this.deleteController = new DeleteDeveloperController()
    this.verifyAsanaEmailController = new VerifyAsanaEmailController()
    this.getAsanaAccountController = new GetAsanaAccountController()
  }

  /**
   * Obtiene la lista de desarrolladores con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Desarrolladores y total
   */
  async getDevelopers(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: DeveloperEntity[]; total: number }> {
    return await this.readController.getDevelopers(page, limit, search, workspaceId)
  }

  /**
   * Crea un nuevo desarrollador
   * @param {Omit<DeveloperEntity, 'id'>} data Datos del desarrollador a crear
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<DeveloperEntity>} Desarrollador creado
   */
  async createDeveloper(
    data: Omit<DeveloperEntity, 'id'>,
    workspaceId?: number
  ): Promise<DeveloperEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.createController.createDeveloper(dataWithWorkspace)
  }

  /**
   * Actualiza un desarrollador existente
   * @param {number} id ID del desarrollador a actualizar
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} data Datos a actualizar
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado
   */
  async updateDeveloper(
    id: number,
    data: Partial<Omit<DeveloperEntity, 'id'>>,
    workspaceId?: number
  ): Promise<DeveloperEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.updateController.updateDeveloper(id, dataWithWorkspace)
  }

  /**
   * Elimina un desarrollador por ID
   * @param {number} id ID del desarrollador a eliminar
   * @returns {Promise<void>}}
   */
  async deleteDeveloper(id: number): Promise<void> {
    await this.deleteController.deleteDeveloper(id)
  }

  /**
   * Verifica si un email existe en Asana
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<{ exists: boolean; message: string }>} Resultado de la verificación
   */
  async verifyAsanaEmail(developerId: number): Promise<{ exists: boolean; message: string }> {
    return await this.verifyAsanaEmailController.verifyEmail(developerId)
  }

  /**
   * Obtiene la cuenta de Asana para un desarrollador
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<void>} Solo realiza la acción, el frontend hará fetch después
   */
  async getAsanaAccount(developerId: number): Promise<void> {
    return await this.getAsanaAccountController.getAsanaAccountRepository.assignGid(
      developerId,
      ''
    )
  }

  /**
   * Obtiene la lista de categorías de desarrollo
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: DevelopmentCategoryEntity[]; total: number; }>} Lista de categorías
   */
  async getDevelopmentCategories(
    workspaceId?: number
  ): Promise<{ data: DevelopmentCategoryEntity[]; total: number }> {
    const api = createAxiosInstance('development-categories')
    const params = workspaceId ? { workspaceId } : {}
    const response = await api.get('', { params })
    const rawCategories: DevelopmentCategoryEntity[] = response.data
    const total = rawCategories.length

    const mappedCategories: DevelopmentCategoryEntity[] = rawCategories.map(
      (cat: DevelopmentCategoryEntity) =>
        new DevelopmentCategoryEntity(
          cat.id,
          cat.name,
          cat.description,
          cat.slackPercentage,
          cat.deletedAt,
          cat.createdAt,
          cat.updatedAt
        )
    )

    return {
      data: mappedCategories,
      total: total
    }
  }

  /**
   * Obtiene la lista de personas
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<Person[]>} Lista de personas
   */
  async getPeople(workspaceId?: number): Promise<Person[]> {
    const api = createAxiosInstance('people')
    const params = workspaceId ? { workspaceId } : {}
    const response = await api.get('', { params })
    return response.data
  }

  /**
   * Obtiene la lista de usuarios del workspace de Asana
   */
  async getAsanaWorkspaceUsers(): Promise<{
    users: { gid: string; name: string; resourceType: string }[];
    message: string;
  }> {
    return await this.getAsanaAccountController.getAsanaAccountRepository.getWorkspaceUsers()
  }

  /**
   * Asigna un GID de Asana a un developer
   */
  async assignAsanaGid(developerId: number, asanaGid: string): Promise<void> {
    return await this.getAsanaAccountController.getAsanaAccountRepository.assignGid(
      developerId,
      asanaGid
    )
  }

  /**
   * Obtiene la lista de usuarios del workspace de Asana por workspaceId
   */
  async getAsanaWorkspaceUsersByWorkspaceId(
    workspaceId: number
  ): Promise<{ users: { gid: string; name: string; resourceType: string }[]; message: string }> {
    return await this.getAsanaAccountController.getWorkspaceUsersByWorkspaceId(workspaceId)
  }

  /**
   * Desvincula un developer de Asana
   */
  async unsyncDeveloper(developerId: number): Promise<void> {
    return await this.getAsanaAccountController.unsyncDeveloper(developerId)
  }

  /**
   * Vincula un desarrollador con GitLab
   * @param {number} developerId ID del desarrollador a vincular
   * @returns {Promise<void>} Resultado de la vinculación
   */
  async linkDeveloperWithGitLab(developerId: number): Promise<void> {
    const api = createAxiosInstance('gitlab')
    await api.post(`/link-developer/${developerId}`)
  }
}
