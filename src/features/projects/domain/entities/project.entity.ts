/**
 * Entidad que representa un proyecto en el sistema.
 * @class ProjectEntity
 */
export class ProjectEntity {
  /**
   * Crea una nueva instancia de ProjectEntity
   * @param {number} id - ID único del proyecto
   * @param {string} name - Nombre del proyecto
   * @param {string | null} photo - URL de la foto del proyecto (opcional)
   * @param {string} description - Descripción del proyecto
   * @param {('analysis'|'active'|'pause'|'finished'|'cancelled')} status - Estado del proyecto
   * @param {number} personId - ID de la persona (Project Manager)
   * @param {number} categoryId - ID de la categoría del proyecto
   * @param {string | null} [deletedAt] - Fecha de eliminación del proyecto (si aplica)
   * @param {string} [createdAt] - Fecha de creación del proyecto
   * @param {string} [updatedAt] - Fecha de última actualización del proyecto
   * @param {string} [code] - Código del proyecto
   * @param {string} [uuid] - UUID del proyecto
   * @param {number} [userId] - ID del usuario creador
   * @param {string} [projectGid] - GID de Asana del proyecto (opcional)
   * @param {string} [teamGid] - GID del team de Asana (opcional)
   * @param {number | null} [webhookOn] - Indica si el webhook está activo (opcional)
   * @param {number | null} [autoSync] - Indica si la sincronización automática está activada (opcional)
   * @param {number | null} [preferredGroupId] - Indica el grupo preferido de GitLab (opcional)
   */
  constructor(
    public readonly id: number,
    public name: string,
    public photo: string | null,
    public description: string,
    public status: 'analysis' | 'active' | 'pause' | 'finished' | 'cancelled',
    public personId: number,
    public categoryId: number,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string,
    public readonly code?: string,
    public readonly uuid?: string,
    public readonly userId?: number,
    public readonly projectGid?: string,
    public readonly teamGid?: string,
    public webhookOn?: number | null,
    public autoSync?: number | null,
    public preferredGroupId?: number | null
  ) {}
}
