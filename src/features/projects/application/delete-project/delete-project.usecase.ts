import type { DeleteProjectPort } from '../../domain/ports/project.ports'

/**
 * Caso de uso para eliminar un proyecto del sistema
 * @class DeleteProjectUseCase
 * @description Maneja la lógica de negocio para la eliminación de proyectos existentes
 */
export class DeleteProjectUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteProjectPort} repository - Repositorio que implementa el puerto de eliminación de proyectos
   */
  constructor(private readonly repository: DeleteProjectPort) {}

  /**
   * Ejecuta el caso de uso para eliminar un proyecto por ID
   * @param {number} id - ID del proyecto a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   */
  async run(id: number): Promise<void> {
    await this.repository.deleteProject(id)
  }
}
