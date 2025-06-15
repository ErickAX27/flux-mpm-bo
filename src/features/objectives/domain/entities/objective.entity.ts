/**
 * Entidad que representa un objetivo dentro de un proyecto.
 * @class ObjectiveEntity
 */
export class ObjectiveEntity {
  /**
   * Crea una nueva instancia de ObjectiveEntity
   * @param {number} id - ID único del objetivo
   * @param {number} projectId - ID del proyecto al que pertenece el objetivo
   * @param {string} name - Nombre del objetivo
   * @param {string} objective - Descripción detallada del objetivo
   * @param {string} [code] - Código del objetivo
   * @param {string | null} [deletedAt] - Fecha de eliminación del objetivo (si aplica)
   * @param {string} [createdAt] - Fecha de creación del objetivo
   * @param {string} [updatedAt] - Fecha de última actualización del objetivo
   */
  constructor(
    public readonly id: number,
    public projectId: number,
    public name: string,
    public objective: string,
    public readonly code?: string,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string
  ) {}
}
