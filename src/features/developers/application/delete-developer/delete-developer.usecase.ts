import type { DeleteDeveloperPort } from '../../domain/ports/developer.ports'

/**
 * Caso de uso para eliminar un desarrollador del sistema
 * @class DeleteDeveloperUseCase
 * @description Maneja la lógica de negocio para la eliminación de desarrolladores existentes
 */
export class DeleteDeveloperUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteDeveloperPort} repository - Repositorio que implementa el puerto de eliminación de desarrolladores
   */
  constructor(private readonly repository: DeleteDeveloperPort) {}

  /**
   * Ejecuta el caso de uso para eliminar un desarrollador por ID
   * @param {number} id - ID del desarrollador a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   */
  async run(id: number): Promise<void> {
    await this.repository.deleteDeveloper(id)
  }
}
