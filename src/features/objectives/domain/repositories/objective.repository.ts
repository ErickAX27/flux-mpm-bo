import type { ObjectiveEntity } from '../entities/objective.entity'

export interface ObjectiveRepository {
  /**
   * Crea un nuevo objetivo.
   * @param {ObjectiveEntity} objective - El objetivo a crear.
   * @returns {Promise<ObjectiveEntity>} El objetivo creado.
   */
  createObjective(
    objective: Omit<ObjectiveEntity, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>
  ): Promise<ObjectiveEntity>;

  /**
   * Busca un objetivo por su ID.
   * @param {number} id - El ID del objetivo.
   * @returns {Promise<ObjectiveEntity | null>} El objetivo encontrado o null si no existe.
   */
  getObjectiveById(id: number): Promise<ObjectiveEntity | null>;

  /**
   * Obtiene todos los objetivos asociados a un proyecto.
   * @param {number} projectId - El ID del proyecto.
   * @returns {Promise<ObjectiveEntity[]>} Una lista de objetivos.
   */
  getObjectivesByProjectId(projectId: number): Promise<ObjectiveEntity[]>;

  /**
   * Actualiza un objetivo existente.
   * @param {number} id - El ID del objetivo a actualizar.
   * @param {ObjectiveEntity} objective - Los datos actualizados del objetivo.
   * @returns {Promise<ObjectiveEntity>} El objetivo actualizado.
   */
  updateObjective(id: number, objective: Partial<ObjectiveEntity>): Promise<ObjectiveEntity>;

  /**
   * Elimina un objetivo por su ID (borrado lógico).
   * @param {number} id - El ID del objetivo a eliminar.
   * @returns {Promise<void>} Una promesa que se resuelve cuando el objetivo es eliminado.
   */
  deleteObjective(id: number): Promise<void>;
}
