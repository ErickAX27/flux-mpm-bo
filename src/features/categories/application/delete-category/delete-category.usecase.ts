import type { DeleteCategoryPort } from '../../domain/ports/category.ports'

/**
 * Caso de uso para eliminar una categoría del sistema
 * @class DeleteCategoryUseCase
 * @description Maneja la lógica de negocio para la eliminación de categorías existentes
 */
export class DeleteCategoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {DeleteCategoryPort} repository - Repositorio que implementa el puerto de eliminación de categorías
   */
  constructor(private readonly repository: DeleteCategoryPort) {}

  /**
   * Ejecuta el caso de uso para eliminar una categoría por ID
   * @param {string} id - ID de la categoría a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   */
  async run(id: string): Promise<void> {
    await this.repository.deleteCategory(id)
  }
}
