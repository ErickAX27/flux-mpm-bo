import type { GetAsanaAccountPort } from '../../domain/ports/developer.ports'
import type { DeveloperEntity } from '../../domain/entities/developer.entity'

/**
 * Caso de uso para obtener cuenta de Asana
 * @class GetAsanaAccountUseCase
 */
export class GetAsanaAccountUseCase {
  /**
   * Constructor del caso de uso
   * @param {GetAsanaAccountPort} getAsanaAccountPort Puerto para obtener cuenta de Asana
   */
  constructor(private readonly getAsanaAccountPort: GetAsanaAccountPort) {}

  /**
   * Obtiene la cuenta de Asana para un desarrollador
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado con asanaAccountGid
   */
  async execute(developerId: number): Promise<DeveloperEntity> {
    return await this.getAsanaAccountPort.getAsanaAccount(developerId)
  }
} 
