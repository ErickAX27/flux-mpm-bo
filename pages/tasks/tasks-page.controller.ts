import { ReadTaskController } from '@/src/features/tasks/infrastructure/controllers/read-task.controller'
import { CreateTaskController } from '@/src/features/tasks/infrastructure/controllers/create-task.controller'
import { UpdateTaskController } from '@/src/features/tasks/infrastructure/controllers/update-task.controller'
import { DeleteTaskController } from '@/src/features/tasks/infrastructure/controllers/delete-task.controller'
import { GetTaskByIdController } from '@/src/features/tasks/infrastructure/controllers/get-task-by-id.controller'
import { ReadBranchController } from '@/src/features/branches/infrastructure/controllers/read-branch.controller'
import { CreateBranchController } from '@/src/features/branches/infrastructure/controllers/create-branch.controller'
import { DeleteBranchController } from '@/src/features/branches/infrastructure/controllers/delete-branch.controller'
import { SyncBranchesController } from '@/src/features/repositories/infrastructure/controllers/sync-branches.controller'
import type { TaskEntity } from '@/src/features/tasks/domain/entities/task.entity'
import type { BranchEntity } from '@/src/features/branches/domain/entities/branch.entity'
import type { CreateBranchData } from '@/src/features/branches/domain/ports/branch.ports'
import type { SyncBranchesResponse } from '@/src/features/repositories/domain/ports/repository.ports'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import type { AxiosInstance } from 'axios'

interface ComplexityGrade {
  id: number;
  grade: string;
  complexitySlackPercentage: number;
  deletedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

interface DevelopmentCategory {
  id: number;
  name: string;
  description: string;
  slackPercentage: number;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

interface Developer {
  id: number;
  personId: number;
  developmentCategoryId: number;
  asanaAccountGid?: string;
  gitlabId?: string;
  workspaceId: number;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Controlador para la página de tareas
 * Coordina todas las operaciones CRUD y la comunicación con la API
 * @class TasksPageController
 */
export class TasksPageController {
  private readonly readController: ReadTaskController
  private readonly createController: CreateTaskController
  private readonly updateController: UpdateTaskController
  private readonly deleteController: DeleteTaskController
  private readonly getTaskByIdController: GetTaskByIdController
  private readonly readBranchController: ReadBranchController
  private readonly createBranchController: CreateBranchController
  private readonly deleteBranchController: DeleteBranchController
  private readonly syncBranchesController: SyncBranchesController

  constructor() {
    this.readController = new ReadTaskController()
    this.createController = new CreateTaskController()
    this.updateController = new UpdateTaskController()
    this.deleteController = new DeleteTaskController()
    this.getTaskByIdController = new GetTaskByIdController()
    this.readBranchController = new ReadBranchController()
    this.createBranchController = new CreateBranchController()
    this.deleteBranchController = new DeleteBranchController()
    this.syncBranchesController = new SyncBranchesController()
  }

  /**
   * Obtiene la lista de tareas con paginación y búsqueda
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por título
   * @param {number} [objectiveId] ID del objetivo para filtrar tareas
   * @returns {Promise<{ data: TaskEntity[]; total: number; }>} Tareas y total
   */
  async getTasks(
    page: number,
    limit: number,
    search?: string,
    objectiveId?: number
  ): Promise<{ data: TaskEntity[]; total: number }> {
    return await this.readController.getTasks(page, limit, search, objectiveId)
  }

  /**
   * Obtiene una tarea por ID
   * @param {number} id ID de la tarea
   * @returns {Promise<TaskEntity>} Tarea
   */
  async getTaskById(id: number): Promise<TaskEntity> {
    return await this.getTaskByIdController.getTaskById(id)
  }

  /**
   * Crea una nueva tarea
   * @param {Omit<TaskEntity, 'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'>} data Datos de la tarea a crear
   * @returns {Promise<TaskEntity>} Tarea creada
   */
  async createTask(
    data: Omit<
      TaskEntity,
      'id' | 'taskCode' | 'deletedAt' | 'createdAt' | 'updatedAt' | 'categories'
    >
  ): Promise<TaskEntity> {
    return await this.createController.createTask(data)
  }

  /**
   * Actualiza una tarea existente
   * @param {number} id ID de la tarea a actualizar
   * @param {Partial<Omit<TaskEntity, 'id' | 'objectiveId' | 'parentTaskId' | 'complexityGrade' | 'developmentLevel' | 'developerId' | 'taskGid' | 'taskCode' | 'estimatedPessimisticMinutes' | 'estimatedOptimisticMinutes' | 'estimatedMinutes' | 'actualMinutes' | 'slackByComplexity' | 'slackByDevelopmentLevel' | 'implementationTimeMinutes' | 'incidentSlack' | 'assignedMinutes' | 'slackPercentageGc' | 'slackPercentageSdl' | 'slackPercentageTotal' | 'assignedActualMinutes' | 'startDate' | 'categories'>>} data Datos a actualizar
   * @returns {Promise<TaskEntity>} Tarea actualizada
   */
  async updateTask(
    id: number,
    data: Partial<
      Omit<
        TaskEntity,
        | 'id'
        | 'objectiveId'
        | 'parentTaskId'
        | 'complexityGrade'
        | 'developmentLevel'
        | 'developerId'
        | 'taskGid'
        | 'taskCode'
        | 'estimatedPessimisticMinutes'
        | 'estimatedOptimisticMinutes'
        | 'estimatedMinutes'
        | 'actualMinutes'
        | 'slackByComplexity'
        | 'slackByDevelopmentLevel'
        | 'implementationTimeMinutes'
        | 'incidentSlack'
        | 'assignedMinutes'
        | 'slackPercentageGc'
        | 'slackPercentageSdl'
        | 'slackPercentageTotal'
        | 'assignedActualMinutes'
        | 'startDate'
        | 'categories'
      >
    >
  ): Promise<TaskEntity> {
    return await this.updateController.updateTask(id, data)
  }

  /**
   * Elimina una tarea por ID
   * @param {number} id ID de la tarea a eliminar
   * @returns {Promise<void>}
   */
  async deleteTask(id: number): Promise<void> {
    await this.deleteController.deleteTask(id)
  }

  /**
   * Obtiene los grados de complejidad
   * @returns {Promise<ComplexityGrade[]>} Lista de grados de complejidad
   */
  async getComplexityGrades(): Promise<ComplexityGrade[]> {
    const api: AxiosInstance = createAxiosInstance('complexity-grades')
    const response = await api.get('')
    return response.data
  }

  /**
   * Obtiene las categorías de desarrollo
   * @returns {Promise<DevelopmentCategory[]>} Lista de categorías de desarrollo
   */
  async getDevelopmentCategories(): Promise<DevelopmentCategory[]> {
    const api: AxiosInstance = createAxiosInstance('development-categories')
    const response = await api.get('')
    return response.data
  }

  /**
   * Obtiene los desarrolladores
   * @param {number} workspaceId ID del workspace
   * @returns {Promise<Developer[]>} Lista de desarrolladores
   */
  async getDevelopers(workspaceId: number): Promise<Developer[]> {
    const api: AxiosInstance = createAxiosInstance('developers')
    const response = await api.get('', { params: { workspaceId } })
    return response.data
  }

  /**
   * Obtiene las ramas de una tarea
   * @param {number} taskId ID de la tarea
   * @returns {Promise<BranchEntity[]>} Lista de ramas
   */
  async getTaskBranches(taskId: number): Promise<BranchEntity[]> {
    return await this.readBranchController.getBranches(undefined, taskId)
  }

  /**
   * Obtiene las ramas de un repositorio
   * @param {number} repositoryId ID del repositorio
   * @returns {Promise<BranchEntity[]>} Lista de ramas
   */
  async getRepositoryBranches(repositoryId: number): Promise<BranchEntity[]> {
    return await this.readBranchController.getBranches(repositoryId)
  }

  /**
   * Crea una nueva rama
   * @param {CreateBranchData} data Datos de la rama a crear
   * @returns {Promise<BranchEntity>} Rama creada
   */
  async createBranch(data: CreateBranchData): Promise<BranchEntity> {
    return await this.createBranchController.createBranch(data)
  }

  /**
   * Elimina una rama por ID
   * @param {number} id ID de la rama a eliminar
   * @returns {Promise<void>}
   */
  async deleteBranch(id: number): Promise<void> {
    await this.deleteBranchController.deleteBranch(id)
  }

  /**
   * Sincroniza las ramas de un repositorio
   * @param {number} repositoryId ID del repositorio
   * @returns {Promise<SyncBranchesResponse>} Respuesta de sincronización
   */
  async syncRepositoryBranches(repositoryId: number): Promise<SyncBranchesResponse> {
    return await this.syncBranchesController.syncBranches(repositoryId)
  }
}
