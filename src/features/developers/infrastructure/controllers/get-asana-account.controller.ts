import { GetAsanaAccountUseCase } from '../../application/get-asana-account/get-asana-account.usecase'
import { GetAsanaAccountRepository } from '../repositories/get-asana-account.repository'
import type { DeveloperEntity } from '../../domain/entities/developer.entity'

/**
 * Controlador para obtener cuenta de Asana
 * @class GetAsanaAccountController
 */
export class GetAsanaAccountController {
  private readonly getAsanaAccountUseCase: GetAsanaAccountUseCase
  public readonly getAsanaAccountRepository: GetAsanaAccountRepository

  /**
   * Constructor del controlador
   * Inicializa el repositorio y el caso de uso
   */
  constructor() {
    this.getAsanaAccountRepository = new GetAsanaAccountRepository()
    this.getAsanaAccountUseCase = new GetAsanaAccountUseCase(this.getAsanaAccountRepository)
  }

  /**
   * Obtiene la cuenta de Asana para un desarrollador
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado con asanaAccountGid
   */
  async getAsanaAccount(developerId: number): Promise<DeveloperEntity> {
    return await this.getAsanaAccountUseCase.execute(developerId)
  }
} 
