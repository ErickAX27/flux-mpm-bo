/**
 * Entidad que representa un desarrollador en el sistema.
 * @class DeveloperEntity
 */
export class DeveloperEntity {
  /**
   * Crea una nueva instancia de DeveloperEntity
   * @param {number} id - ID único del desarrollador
   * @param {number} gitlabUserId - ID de GitLab del desarrollador
   * @param {string} gitlabAvatar - Avatar de GitLab del desarrollador
   * @param {number} personId - ID de la persona asociada
   * @param {string} asanaId - ID de Asana del desarrollador
   * @param {string} gitlabId - ID de GitLab del desarrollador
   * @param {number | null} developmentCategoryId - ID de la categoría de desarrollo
   * @param {string | null} [asanaAccountGid] - GID de la cuenta de Asana del desarrollador
   * @param {number} [workspaceId] - ID del workspace
   * @param {string | null} [deletedAt] - Fecha de eliminación del desarrollador (si aplica)
   * @param {string} [createdAt] - Fecha de creación del desarrollador
   * @param {string} [updatedAt] - Fecha de última actualización del desarrollador
   */
  constructor(
    public readonly id: number,
    public gitlabUserId: number,
    public gitlabAvatar: string,
    public personId: number,
    public asanaId: string,
    public gitlabId: string,
    public developmentCategoryId: number | null,
    public readonly asanaAccountGid?: string | null,
    public readonly workspaceId?: number,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string
  ) {}
}
