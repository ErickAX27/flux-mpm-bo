/**
 * Entidad que representa una categoría de desarrollo en el sistema.
 * @class DevelopmentCategoryEntity
 */
export class DevelopmentCategoryEntity {
  /**
   * Crea una nueva instancia de DevelopmentCategoryEntity
   * @param {number} id - ID único de la categoría
   * @param {string} name - Nombre de la categoría
   * @param {string} description - Descripción de la categoría
   * @param {number} slackPercentage - Porcentaje de slack asignado
   * @param {string | null} [deletedAt] - Fecha de eliminación de la categoría (si aplica)
   * @param {string | null} [createdAt] - Fecha de creación de la categoría
   * @param {string | null} [updatedAt] - Fecha de última actualización de la categoría
   */
  constructor(
    public readonly id: number,
    public name: string,
    public description: string,
    public slackPercentage: number,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string | null,
    public readonly updatedAt?: string | null
  ) {}
}
