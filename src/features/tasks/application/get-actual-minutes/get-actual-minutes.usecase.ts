import type { GetActualMinutesPort } from '../../domain/ports/task.ports'

/**
 * Caso de uso para obtener los minutos actuales de una tarea.
 * @class GetActualMinutesUseCase
 * @description Permite obtener los minutos actuales de una tarea a través del puerto TaskPort.
 */
export class GetActualMinutesUseCase {
  /**
   * Constructor del caso de uso.
   * @param {GetActualMinutesPort} taskPort Puerto de acceso a tareas
   */
  constructor(private readonly taskPort: GetActualMinutesPort) {}

  /**
   * Ejecuta el caso de uso para obtener los minutos actuales de una tarea.
   * @param {number} taskId ID de la tarea
   * @returns {Promise<number>} Minutos actuales de la tarea
   */
  async execute(taskId: number): Promise<number> {
    return this.taskPort.getActualMinutes(taskId)
  }
} 
