import type { UpdateActualMinutesPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para actualizar los minutos actuales de una tarea.
 * @class UpdateActualMinutesUseCase
 * @description Permite actualizar los minutos actuales de una tarea a través del puerto TaskPort.
 */
export class UpdateActualMinutesUseCase {
  /**
   * Constructor del caso de uso.
   * @param {UpdateActualMinutesPort} taskPort Puerto de acceso a tareas
   */
  constructor(private readonly taskPort: UpdateActualMinutesPort) {}

  /**
   * Ejecuta el caso de uso para actualizar los minutos actuales de una tarea.
   * @param {number} taskId ID de la tarea
   * @param {number} actualMinutes Minutos actuales a guardar
   * @returns {Promise<void>} Promesa que se resuelve cuando se actualizan los minutos
   */
  async execute(taskId: number, actualMinutes: number): Promise<void> {
    return this.taskPort.updateActualMinutes(taskId, actualMinutes)
  }
} 
