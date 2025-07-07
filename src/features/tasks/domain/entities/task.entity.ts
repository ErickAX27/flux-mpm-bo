/**
 * Entidad que representa una tarea dentro de un objetivo.
 * @class TaskEntity
 */
export class TaskEntity {
  /**
   * Crea una nueva instancia de TaskEntity
   * @param {number} id - ID único de la tarea
   * @param {number} objectiveId - ID del objetivo al que pertenece la tarea
   * @param {number | null} parentTaskId - ID de la tarea padre (opcional)
   * @param {number | null} complexityGrade - Grado de complejidad
   * @param {number | null} developmentLevel - Nivel de desarrollo
   * @param {number} developerId - ID del desarrollador asignado
   * @param {string | null} taskGid - GID de Asana de la tarea (opcional)
   * @param {string | null} taskCode - Código de la tarea
   * @param {string | null} taskTitle - Título de la tarea
   * @param {string | null} description - Descripción de la tarea
   * @param {number | null} estimatedPessimisticMinutes - Tiempo estimado pesimista en minutos
   * @param {number | null} estimatedOptimisticMinutes - Tiempo estimado optimista en minutos
   * @param {number | null} estimatedMinutes - Tiempo estimado en minutos
   * @param {number | null} actualMinutes - Tiempo real en minutos
   * @param {number | null} slackByComplexity - Holgura por complejidad
   * @param {number | null} slackByDevelopmentLevel - Holgura por nivel de desarrollo
   * @param {number | null} implementationTimeMinutes - Tiempo de implementación en minutos
   * @param {number | null} incidentSlack - Holgura por incidencia
   * @param {number | null} assignedMinutes - Minutos asignados
   * @param {number | null} slackPercentageGc - Porcentaje de holgura por grado de complejidad
   * @param {number | null} slackPercentageSdl - Porcentaje de holgura por SDL
   * @param {number | null} slackPercentageTotal - Porcentaje total de holgura
   * @param {number | null} assignedActualMinutes - Minutos reales asignados
   * @param {('in_progress'|'done')} status - Estado de la tarea
   * @param {string | null} startDate - Fecha de inicio
   * @param {string | null} endDate - Fecha de fin
   * @param {string | null} [deletedAt] - Fecha de eliminación de la tarea (si aplica)
   * @param {string} [createdAt] - Fecha de creación de la tarea
   * @param {string} [updatedAt] - Fecha de última actualización de la tarea
   * @param {Array} [categories] - Categorías asociadas a la tarea
   */
  constructor(
    public readonly id: number,
    public objectiveId: number,
    public parentTaskId: number | null,
    public complexityGrade: number | null,
    public developmentLevel: number | null,
    public developerId: number,
    public taskGid: string | null,
    public taskCode: string | null,
    public taskTitle: string | null,
    public description: string | null,
    public estimatedPessimisticMinutes: number | null,
    public estimatedOptimisticMinutes: number | null,
    public estimatedMinutes: number | null,
    public actualMinutes: number | null,
    public slackByComplexity: number | null,
    public slackByDevelopmentLevel: number | null,
    public implementationTimeMinutes: number | null,
    public incidentSlack: number | null,
    public assignedMinutes: number | null,
    public slackPercentageGc: number | null,
    public slackPercentageSdl: number | null,
    public slackPercentageTotal: number | null,
    public assignedActualMinutes: number | null,
    public status: 'in_progress' | 'done',
    public startDate: string | null,
    public endDate: string | null,
    public readonly deletedAt?: string | null,
    public readonly createdAt?: string,
    public readonly updatedAt?: string,
    public readonly categories?: Array<{
      id: number;
      categoryName: string;
      categoryValue: string;
      code: string;
      workspaceId: number;
      deletedAt?: string | null;
      createdAt?: string;
      updatedAt?: string;
    }>
  ) {}
}
