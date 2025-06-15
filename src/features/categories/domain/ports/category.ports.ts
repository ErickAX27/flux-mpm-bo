import type { CategoryEntity } from '../entities/category.entity'

/**
 * Puerto para obtener categorías (con paginación y búsqueda)
 */
export interface ReadCategoryPort {
  /**
   * Obtiene una lista de categorías con paginación y filtro por nombre
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @returns {Promise<{ data: CategoryEntity[]; total: number; }>} Categorías y total
   */
  getCategories(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: CategoryEntity[]; total: number }>;
}

/**
 * Puerto para crear una categoría
 */
export interface CreateCategoryPort {
  /**
   * Crea una nueva categoría
   * @param {Omit<CategoryEntity, 'id'>} data Datos de la categoría
   * @returns {Promise<CategoryEntity>} Categoría creada
   */
  createCategory(data: Omit<CategoryEntity, 'id'>): Promise<CategoryEntity>;
}

/**
 * Puerto para actualizar una categoría
 */
export interface UpdateCategoryPort {
  /**
   * Actualiza una categoría existente
   * @param {string} id ID de la categoría
   * @param {Partial<Omit<CategoryEntity, 'id'>>} data Datos a actualizar
   * @returns {Promise<CategoryEntity>} Categoría actualizada
   */
  updateCategory(id: string, data: Partial<Omit<CategoryEntity, 'id'>>): Promise<CategoryEntity>;
}

/**
 * Puerto para eliminar una categoría
 */
export interface DeleteCategoryPort {
  /**
   * Elimina una categoría por ID
   * @param {string} id ID de la categoría
   * @returns {Promise<void>} Sin retorno
   */
  deleteCategory(id: string): Promise<void>;
}
