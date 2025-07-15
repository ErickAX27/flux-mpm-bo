/**
 * Controlador para actualizar los minutos actuales de una tarea.
 * @class UpdateActualMinutesController
 * @description Expone el método updateActualMinutes para actualizar los minutos actuales de una tarea.
 */
import { UpdateActualMinutesUseCase } from '../../application/update-actual-minutes/update-actual-minutes.usecase'
import { UpdateActualMinutesRepository } from '../repositories/update-actual-minutes.repository'
import type { UpdateActualMinutesPort } from '../../domain/ports/task.ports'

const repo: UpdateActualMinutesPort = new UpdateActualMinutesRepository()
const usecase = new UpdateActualMinutesUseCase(repo)

/**
 * Controlador para actualizar los minutos actuales de una tarea.
 * @class UpdateActualMinutesController
 * @description Expone el método updateActualMinutes para actualizar los minutos actuales de una tarea.
 */
export class UpdateActualMinutesController {
  /**
   * Actualiza los minutos actuales de una tarea.
   * @param {number} taskId ID de la tarea
   * @param {number} actualMinutes Minutos actuales a guardar
   * @returns {Promise<void>} Promesa que se resuelve cuando se actualizan los minutos
   */
  async updateActualMinutes(taskId: number, actualMinutes: number): Promise<void> {
    return usecase.execute(taskId, actualMinutes)
  }
} 
