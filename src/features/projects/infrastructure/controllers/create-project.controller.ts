import { CreateProjectUseCase } from '../../application/create-project/create-project.usecase'
import { CreateProjectRepository } from '../repositories/create-project.repository'
import type { ProjectEntity } from '../../domain/entities/project.entity'

/**
 * Controlador para la creación de proyectos
 * Coordina la operación de creación y la comunicación entre la capa de aplicación y la infraestructura
 * @class CreateProjectController
 */
export class CreateProjectController {
  private readonly repository: CreateProjectRepository
  private readonly createProjectUseCase: CreateProjectUseCase

  /**
   * Constructor del controlador de creación de proyectos
   */
  constructor() {
    this.repository = new CreateProjectRepository()
    this.createProjectUseCase = new CreateProjectUseCase(this.repository)
  }

  /**
   * Crea un nuevo proyecto
   * @param {Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>} data Datos del proyecto a crear
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto creado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async createProject(
    data: Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>
  ): Promise<ProjectEntity> {
    return await this.createProjectUseCase.run(data)
  }
}
