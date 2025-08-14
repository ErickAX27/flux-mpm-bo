import { UpdateRepositoryUseCase } from '../../application/update-repository/update-repository.usecase'
import { UpdateRepositoryRepository } from '../repositories/update-repository.repository'
import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { UpdateRepositoryData } from '../../domain/ports/repository.ports'

/**
 * Controlador para la actualización de repositorios
 * @class UpdateRepositoryController
 */
export class UpdateRepositoryController {
  private readonly repository: UpdateRepositoryRepository
  private readonly updateRepositoryUseCase: UpdateRepositoryUseCase

  /**
   * Constructor del controlador de actualización de repositorios
   */
  constructor() {
    this.repository = new UpdateRepositoryRepository()
    this.updateRepositoryUseCase = new UpdateRepositoryUseCase(this.repository)
  }

  /**
   * Actualiza un repositorio existente
   * @param {number} id - ID del repositorio a actualizar
   * @param {UpdateRepositoryData} data - Datos del repositorio a actualizar
   * @returns {Promise<RepositoryEntity>} Repositorio actualizado
   */
  public async updateRepository(id: number, data: UpdateRepositoryData): Promise<RepositoryEntity> {
    return await this.updateRepositoryUseCase.updateRepository(id, data)
  }
} 
