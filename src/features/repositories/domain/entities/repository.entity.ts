/**
 * Entidad que representa un repositorio de GitLab en el sistema.
 * @class RepositoryEntity
 */
export class RepositoryEntity {
  /**
   * Crea una nueva instancia de RepositoryEntity
   * @param {number} id - ID único del repositorio
   * @param {number} gitlabId - ID del repositorio en GitLab
   * @param {string} name - Nombre del repositorio
   * @param {string} url - URL del repositorio
   * @param {string} description - Descripción del repositorio
   * @param {number} projectId - ID del proyecto al que pertenece
   * @param {number} groupId - ID del grupo de GitLab
   * @param {string} [createdAt] - Fecha de creación del repositorio
   * @param {string} [updatedAt] - Fecha de última actualización del repositorio
   * @param {string | null} [deletedAt] - Fecha de eliminación del repositorio (si aplica)
   * @param {object} [project] - Información del proyecto
   * @param {number} project.id - ID del proyecto
   * @param {string} project.name - Nombre del proyecto
   * @param {string} project.code - Código del proyecto
   * @param {number | null} project.preferredGroupId - ID del grupo preferido del proyecto
   * @param {object} [gitlabGroup] - Información del grupo de GitLab
   * @param {number} gitlabGroup.id - ID del grupo de GitLab
   * @param {string} gitlabGroup.name - Nombre del grupo de GitLab
   * @param {number} gitlabGroup.gitlabId - ID del grupo en GitLab
   * @param {string} gitlabGroup.path - Ruta del grupo en GitLab
   */
  constructor(
    public readonly id: number,
    public gitlabId: number,
    public name: string,
    public url: string,
    public description: string,
    public projectId: number,
    public groupId: number,
    public readonly createdAt?: string,
    public readonly updatedAt?: string,
    public readonly deletedAt?: string | null,
    public readonly project?: {
      id: number
      name: string
      code: string
      preferredGroupId: number | null
    },
    public readonly gitlabGroup?: {
      id: number
      name: string
      gitlabId: number
      path: string
    }
  ) {}
} 
