import { GetActualMinutesUseCase } from '../../application/get-actual-minutes/get-actual-minutes.usecase'
import { GetActualMinutesRepository } from '../repositories/get-actual-minutes.repository'
import type { GetActualMinutesPort } from '../../domain/ports/task.ports'

const repo: GetActualMinutesPort = new GetActualMinutesRepository()
const usecase = new GetActualMinutesUseCase(repo)

/**
 * Controlador para obtener los minutos actuales de una tarea.
 * @class GetActualMinutesController
 * @description Expone el método getActualMinutes para obtener los minutos actuales de una tarea.
 */
export class GetActualMinutesController {
  /**
   * Obtiene los minutos actuales de una tarea.
   * @param {number} taskId ID de la tarea
   * @returns {Promise<number>} Minutos actuales de la tarea
   */
  async getActualMinutes(taskId: number): Promise<number> {
    return usecase.execute(taskId)
  }
} 
