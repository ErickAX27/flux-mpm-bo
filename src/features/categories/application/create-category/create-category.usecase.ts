import type { CategoryEntity } from '../../domain/entities/category.entity'
import type { CreateCategoryPort } from '../../domain/ports/category.ports'

/**
 * Caso de uso para crear una nueva categoría en el sistema
 * @class CreateCategoryUseCase
 * @description Maneja la lógica de negocio para la creación de nuevas categorías
 */
export class CreateCategoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateCategoryPort} repository - Repositorio que implementa el puerto de creación de categorías
   */
  constructor(private readonly repository: CreateCategoryPort) {}

  /**
   * Ejecuta el caso de uso para crear una categoría
   * @param {Omit<CategoryEntity, 'id'>} data - Datos de la categoría a crear
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría creada
   */
  async run(data: Omit<CategoryEntity, 'id'>): Promise<CategoryEntity> {
    return await this.repository.createCategory(data)
  }
}
