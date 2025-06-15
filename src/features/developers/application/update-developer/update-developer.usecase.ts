import type { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { UpdateDeveloperPort } from '../../domain/ports/developer.ports'

/**
 * Caso de uso para actualizar un desarrollador existente
 * @class UpdateDeveloperUseCase
 * @description Maneja la lógica de negocio para la actualización de desarrolladores existentes
 */
export class UpdateDeveloperUseCase {
  /**
   * Constructor del caso de uso
   * @param {UpdateDeveloperPort} repository - Repositorio que implementa el puerto de actualización de desarrolladores
   */
  constructor(private readonly repository: UpdateDeveloperPort) {}

  /**
   * Ejecuta el caso de uso para actualizar un desarrollador
   * @param {number} id - ID del desarrollador a actualizar
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} data - Datos a actualizar del desarrollador
   * @returns {Promise<DeveloperEntity>} Promesa que se resuelve con el desarrollador actualizado
   */
  async run(id: number, data: Partial<Omit<DeveloperEntity, 'id'>>): Promise<DeveloperEntity> {
    return await this.repository.updateDeveloper(id, data)
  }
}
