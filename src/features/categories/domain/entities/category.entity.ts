/**
 * Entidad que representa una categoría en el sistema.
 * @class CategoryEntity
 */
export class CategoryEntity {
  /**
   * Crea una nueva instancia de CategoryEntity
   * @param {string} id - ID único de la categoría
   * @param {string} categoryName - Nombre de la categoría
   * @param {string} categoryValue - Valor de la categoría
   * @param {string} [code] - Código de la categoría
   * @param {string | null} [deletedAt] - Fecha de eliminación de la categoría (si aplica)
   * @param {string} [createdAt] - Fecha de creación de la categoría
   * @param {string} [updatedAt] - Fecha de última actualización de la categoría
   */
  constructor(
    public readonly id: string,
    public categoryName: string,
    public categoryValue: string,
    public readonly code?: string,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string
  ) {}
}
