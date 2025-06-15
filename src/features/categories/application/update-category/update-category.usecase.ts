import type { CategoryEntity } from '../../domain/entities/category.entity'
import type { UpdateCategoryPort } from '../../domain/ports/category.ports'

/**
 * Caso de uso para actualizar una categoría existente
 * @class UpdateCategoryUseCase
 * @description Maneja la lógica de negocio para la actualización de categorías en el sistema
 */
export class UpdateCategoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {UpdateCategoryPort} repository - Repositorio que implementa el puerto de actualización de categorías
   */
  constructor(private readonly repository: UpdateCategoryPort) {}

  /**
   * Ejecuta el caso de uso para actualizar una categoría
   * @param {string} id - ID de la categoría a actualizar
   * @param {Partial<Omit<CategoryEntity, 'id'>>} data - Datos parciales de la categoría que se actualizarán
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la entidad de categoría actualizada
   */
  async run(id: string, data: Partial<Omit<CategoryEntity, 'id'>>): Promise<CategoryEntity> {
    return await this.repository.updateCategory(id, data)
  }
}
