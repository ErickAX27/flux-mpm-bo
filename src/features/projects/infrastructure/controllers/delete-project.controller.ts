import { DeleteProjectUseCase } from '../../application/delete-project/delete-project.usecase'
import { DeleteProjectRepository } from '../repositories/delete-project.repository'

/**
 * Controlador para la eliminación de proyectos
 * Coordina la operación de eliminación y la comunicación entre la capa de aplicación y la infraestructura
 * @class DeleteProjectController
 */
export class DeleteProjectController {
  private readonly repository: DeleteProjectRepository
  private readonly deleteProjectUseCase: DeleteProjectUseCase

  /**
   * Constructor del controlador de eliminación de proyectos
   */
  constructor() {
    this.repository = new DeleteProjectRepository()
    this.deleteProjectUseCase = new DeleteProjectUseCase(this.repository)
  }

  /**
   * Elimina un proyecto por ID
   * @param {number} id ID del proyecto a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async deleteProject(id: number): Promise<void> {
    await this.deleteProjectUseCase.run(id)
  }
}
