import { UpdateCategoryUseCase } from '../../application/update-category/update-category.usecase'
import { UpdateCategoryRepository } from '../repositories/update-category.repository'
import type { CategoryEntity } from '../../domain/entities/category.entity'

/**
 * Controlador para la actualización de categorías
 * Coordina la operación de actualización y la comunicación entre la capa de aplicación y la infraestructura
 * @class UpdateCategoryController
 */
export class UpdateCategoryController {
  private readonly repository: UpdateCategoryRepository
  private readonly updateCategoryUseCase: UpdateCategoryUseCase

  /**
   * Constructor del controlador de actualización de categorías
   */
  constructor() {
    this.repository = new UpdateCategoryRepository()
    this.updateCategoryUseCase = new UpdateCategoryUseCase(this.repository)
  }

  /**
   * Actualiza una categoría existente
   * @param {string} id ID de la categoría a actualizar
   * @param {Partial<Omit<CategoryEntity, 'id'>>} data Datos a actualizar de la categoría
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría actualizada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async updateCategory(
    id: string,
    data: Partial<Omit<CategoryEntity, 'id'>>
  ): Promise<CategoryEntity> {
    return await this.updateCategoryUseCase.run(id, data)
  }
}
