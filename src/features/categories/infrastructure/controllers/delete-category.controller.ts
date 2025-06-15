import { DeleteCategoryUseCase } from '../../application/delete-category/delete-category.usecase'
import { DeleteCategoryRepository } from '../repositories/delete-category.repository'

/**
 * Controlador para la eliminación de categorías
 * Coordina la operación de eliminación y la comunicación entre la capa de aplicación y la infraestructura
 * @class DeleteCategoryController
 */
export class DeleteCategoryController {
  private readonly repository: DeleteCategoryRepository
  private readonly deleteCategoryUseCase: DeleteCategoryUseCase

  /**
   * Constructor del controlador de eliminación de categorías
   */
  constructor() {
    this.repository = new DeleteCategoryRepository()
    this.deleteCategoryUseCase = new DeleteCategoryUseCase(this.repository)
  }

  /**
   * Elimina una categoría por ID
   * @param {string} id ID de la categoría a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la eliminación es exitosa
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  public async deleteCategory(id: string): Promise<void> {
    await this.deleteCategoryUseCase.run(id)
  }
}
