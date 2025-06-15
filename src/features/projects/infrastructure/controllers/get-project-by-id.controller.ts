import { GetProjectByIdUseCase } from '../../application/read-project/get-project-by-id.usecase'
import { GetProjectByIdRepository } from '../repositories/get-project-by-id.repository'
import type { ProjectEntity } from '../../domain/entities/project.entity'

/**
 * Controlador para la obtención de un proyecto por ID
 * Coordina la operación de lectura y la comunicación entre la capa de aplicación y la infraestructura
 * @class GetProjectByIdController
 */
export class GetProjectByIdController {
  private readonly repository: GetProjectByIdRepository
  private readonly getProjectByIdUseCase: GetProjectByIdUseCase

  /**
   * Constructor del controlador de obtención de proyecto por ID
   */
  constructor() {
    this.repository = new GetProjectByIdRepository()
    this.getProjectByIdUseCase = new GetProjectByIdUseCase(this.repository)
  }

  /**
   * Obtiene un proyecto por ID
   * @param {number} id ID del proyecto a obtener
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto
   */
  public async getProjectById(id: number): Promise<ProjectEntity> {
    return await this.getProjectByIdUseCase.run(id)
  }
}
