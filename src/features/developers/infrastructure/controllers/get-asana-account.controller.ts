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

  /**
   * Obtiene los usuarios del workspace por ID del workspace
   * @param {number} workspaceId - ID del workspace para obtener usuarios
   * @returns {Promise<{ users: { gid: string; name: string; resourceType: string; }[]; message: string; }>} Lista de usuarios del workspace
   */
  async getWorkspaceUsersByWorkspaceId(
    workspaceId: number
  ): Promise<{ users: { gid: string; name: string; resourceType: string }[]; message: string }> {
    return await this.getAsanaAccountRepository.getWorkspaceUsersByWorkspaceId(workspaceId)
  }

  /**
   * Desvincula la cuenta de Asana de un desarrollador
   * @param {number} developerId - ID del desarrollador a desvincular
   * @returns {Promise<void>} Promesa que se resuelve cuando se completa la desvinculación
   */
  async unsyncDeveloper(developerId: number): Promise<void> {
    return await this.getAsanaAccountRepository.unsyncDeveloper(developerId)
  }
}
