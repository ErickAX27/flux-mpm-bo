import { ReadDeveloperController } from '@/src/features/developers/infrastructure/controllers/read-developer.controller'
import { CreateDeveloperController } from '@/src/features/developers/infrastructure/controllers/create-developer.controller'
import { UpdateDeveloperController } from '@/src/features/developers/infrastructure/controllers/update-developer.controller'
import { DeleteDeveloperController } from '@/src/features/developers/infrastructure/controllers/delete-developer.controller'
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

  constructor() {
    this.readController = new ReadDeveloperController()
    this.createController = new CreateDeveloperController()
    this.updateController = new UpdateDeveloperController()
    this.deleteController = new DeleteDeveloperController()
  }

  /**
   * Obtiene la lista de desarrolladores con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Desarrolladores y total
   */
  async getDevelopers(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: DeveloperEntity[]; total: number }> {
    return await this.readController.getDevelopers(page, limit, search)
  }

  /**
   * Crea un nuevo desarrollador
   * @param {Omit<DeveloperEntity, 'id'>} data Datos del desarrollador a crear
   * @returns {Promise<DeveloperEntity>} Desarrollador creado
   */
  async createDeveloper(data: Omit<DeveloperEntity, 'id'>): Promise<DeveloperEntity> {
    return await this.createController.createDeveloper(data)
  }

  /**
   * Actualiza un desarrollador existente
   * @param {number} id ID del desarrollador a actualizar
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} data Datos a actualizar
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado
   */
  async updateDeveloper(
    id: number,
    data: Partial<Omit<DeveloperEntity, 'id'>>
  ): Promise<DeveloperEntity> {
    return await this.updateController.updateDeveloper(id, data)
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
   * Obtiene la lista de categorías de desarrollo
   * @returns {Promise<{ data: DevelopmentCategoryEntity[]; total: number; }>} Lista de categorías
   */
  async getDevelopmentCategories(): Promise<{ data: DevelopmentCategoryEntity[]; total: number }> {
    const api = createAxiosInstance('development-categories')
    const response = await api.get('')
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
   * @returns {Promise<Person[]>} Lista de personas
   */
  async getPeople(): Promise<Person[]> {
    const api = createAxiosInstance('people')
    const response = await api.get('')
    return response.data
  }
}
