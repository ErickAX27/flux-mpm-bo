import { CreateCategoryUseCase } from '../../application/create-category/create-category.usecase'
import { CreateCategoryRepository } from '../repositories/create-category.repository'
import type { CategoryEntity } from '../../domain/entities/category.entity'

/**
 * Controlador para la creación de categorías
 * Coordina la operación de creación y la comunicación entre la capa de aplicación y la infraestructura
 * @class CreateCategoryController
 */
export class CreateCategoryController {
  private readonly repository: CreateCategoryRepository
  private readonly createCategoryUseCase: CreateCategoryUseCase

  /**
   * Constructor del controlador de creación de categorías
   */
  constructor() {
    this.repository = new CreateCategoryRepository()
    this.createCategoryUseCase = new CreateCategoryUseCase(this.repository)
  }

  /**
   * Crea una nueva categoría
   * @param {Omit<CategoryEntity, 'id'>} data Datos de la categoría a crear
   * @returns {Promise<CategoryEntity>} Promesa que se resuelve con la categoría creada
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async createCategory(data: Omit<CategoryEntity, 'id'>): Promise<CategoryEntity> {
    return await this.createCategoryUseCase.run(data)
  }
}
