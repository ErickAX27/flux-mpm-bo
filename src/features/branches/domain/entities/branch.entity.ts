/**
 * Entidad que representa una rama de GitLab en el sistema.
 * @class BranchEntity
 */
export class BranchEntity {
  /**
   * Crea una nueva instancia de BranchEntity
   * @param {number} id - ID único de la rama
   * @param {string} name - Nombre de la rama
   * @param {boolean} isDefault - Indica si es la rama por defecto
   * @param {boolean} isProtected - Indica si la rama está protegida
   * @param {number} repositoryId - ID del repositorio al que pertenece
   * @param {number} taskId - ID de la tarea asociada
   * @param {number | null} gitlabId - ID de la rama en GitLab
   * @param {string} [createdAt] - Fecha de creación de la rama
   * @param {string} [updatedAt] - Fecha de última actualización de la rama
   * @param {string | null} [deletedAt] - Fecha de eliminación de la rama (si aplica)
   * @param {number | null} [baseBranchId] - ID de la rama base
   * @param {object} [repository] - Información del repositorio
   * @param {number} repository.id - ID del repositorio
   * @param {string} repository.name - Nombre del repositorio
   * @param {number} repository.gitlabId - ID del repositorio en GitLab
   * @param {object} [task] - Información de la tarea
   * @param {number} task.id - ID de la tarea
   * @param {string} task.taskCode - Código de la tarea
   * @param {string} task.taskTitle - Título de la tarea
   */
  constructor(
    public readonly id: number,
    public name: string,
    public isDefault: boolean,
    public isProtected: boolean,
    public repositoryId: number,
    public taskId: number,
    public gitlabId: number | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string,
    public readonly deletedAt?: string | null,
    public readonly baseBranchId?: number | null,
    public readonly repository?: {
      id: number
      name: string
      gitlabId: number
    },
    public readonly task?: {
      id: number
      taskCode: string
      taskTitle: string
    }
  ) {}
} 
