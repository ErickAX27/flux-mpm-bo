import { ReadProjectController } from '@/src/features/projects/infrastructure/controllers/read-project.controller'
import { CreateProjectController } from '@/src/features/projects/infrastructure/controllers/create-project.controller'
import { UpdateProjectController } from '@/src/features/projects/infrastructure/controllers/update-project.controller'
import { DeleteProjectController } from '@/src/features/projects/infrastructure/controllers/delete-project.controller'
import { GetProjectByIdController } from '@/src/features/projects/infrastructure/controllers/get-project-by-id.controller'
import { GetAsanaProjectsRepository } from '@/src/features/projects/infrastructure/repositories/get-asana-projects.repository'
import { GetAsanaTeamsRepository } from '@/src/features/projects/infrastructure/repositories/get-asana-teams.repository'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import type { CategoryEntity } from '@/src/features/categories/domain/entities/category.entity'
import type { Person } from '@/src/features/auth/infrastructure/repositories/person.repository'
import type { AxiosInstance } from 'axios'
import type { AsanaProjectsResponse } from '@/src/features/projects/infrastructure/repositories/get-asana-projects.repository'
import type { AsanaTeamsResponse } from '@/src/features/projects/infrastructure/repositories/get-asana-teams.repository'

/**
 * Controlador para la página de proyectos
 * Coordina todas las operaciones CRUD y la comunicación con la API
 * @class ProjectsPageController
 */
export class ProjectsPageController {
  private readonly readController: ReadProjectController
  private readonly createController: CreateProjectController
  private readonly updateController: UpdateProjectController
  private readonly deleteController: DeleteProjectController
  private readonly getProjectByIdController: GetProjectByIdController
  private readonly getAsanaProjectsRepository: GetAsanaProjectsRepository
  private readonly getAsanaTeamsRepository: GetAsanaTeamsRepository

  constructor() {
    this.readController = new ReadProjectController()
    this.createController = new CreateProjectController()
    this.updateController = new UpdateProjectController()
    this.deleteController = new DeleteProjectController()
    this.getProjectByIdController = new GetProjectByIdController()
    this.getAsanaProjectsRepository = new GetAsanaProjectsRepository()
    this.getAsanaTeamsRepository = new GetAsanaTeamsRepository()
  }

  /**
   * Obtiene la lista de proyectos con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: ProjectEntity[]; total: number; }>} Proyectos y total
   */
  async getProjects(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: ProjectEntity[]; total: number }> {
    return await this.readController.getProjects(page, limit, search, workspaceId)
  }

  /**
   * Obtiene un proyecto por ID
   * @param {number} id ID del proyecto
   * @returns {Promise<ProjectEntity>} Proyecto
   */
  async getProjectById(id: number): Promise<ProjectEntity> {
    return await this.getProjectByIdController.getProjectById(id)
  }

  /**
   * Crea un nuevo proyecto
   * @param {Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>} data Datos del proyecto a crear
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<ProjectEntity>} Proyecto creado
   */
  async createProject(
    data: Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>,
    workspaceId?: number
  ): Promise<ProjectEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.createController.createProject(dataWithWorkspace)
  }

  /**
   * Actualiza un proyecto existente
   * @param {number} id ID del proyecto a actualizar
   * @param {Partial<Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>>} data Datos a actualizar
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<ProjectEntity>} Proyecto actualizado
   */
  async updateProject(
    id: number,
    data: Partial<
      Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>
    >,
    workspaceId?: number
  ): Promise<ProjectEntity> {
    const dataWithWorkspace = workspaceId ? { ...data, workspaceId } : data
    return await this.updateController.updateProject(id, dataWithWorkspace)
  }

  /**
   * Actualiza solo el campo autoSync de un proyecto
   * @param {number} id ID del proyecto
   * @param {number} autoSync Nuevo valor de autoSync
   * @returns {Promise<{ id: number; autoSync: number }>}
   */
  async updateAutoSync(id: number, autoSync: number): Promise<{ id: number; autoSync: number }> {
    return await this.updateController.updateAutoSync(id, autoSync)
  }

  /**
   * Elimina un proyecto por ID
   * @param {number} id ID del proyecto a eliminar
   * @returns {Promise<void>}
   */
  async deleteProject(id: number): Promise<void> {
    await this.deleteController.deleteProject(id)
  }

  /**
   * Obtiene la lista de categorías de proyectos
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Lista de categorías
   */
  async getProjectCategories(): Promise<{ data: CategoryEntity[]; total: number }> {
    const api: AxiosInstance = createAxiosInstance('categories')
    const response = await api.get('')
    return response.data
  }

  /**
   * Obtiene la lista de personas
   * @returns {Promise<Person[]>} Lista de personas
   */
  async getPeople(): Promise<Person[]> {
    const api: AxiosInstance = createAxiosInstance('people')
    const response = await api.get('')
    return response.data
  }

  /**
   * Obtiene los proyectos de Asana para un workspace
   * @param {number} workspaceId ID del workspace
   * @returns {Promise<AsanaProjectsResponse>} Proyectos de Asana
   */
  async getAsanaProjects(workspaceId: number): Promise<AsanaProjectsResponse> {
    return await this.getAsanaProjectsRepository.getAsanaProjects(workspaceId)
  }

  /**
   * Obtiene los teams de Asana para un workspace
   * @param {number} workspaceId ID del workspace
   * @returns {Promise<AsanaTeamsResponse>} Teams de Asana
   */
  async getAsanaTeams(workspaceId: number): Promise<AsanaTeamsResponse> {
    return await this.getAsanaTeamsRepository.getAsanaTeams(workspaceId)
  }
}
