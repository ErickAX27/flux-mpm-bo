import { CreateRepositoryUseCase } from '../../application/create-repository/create-repository.usecase'
import { CreateRepositoryRepository } from '../repositories/create-repository.repository'
import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { CreateRepositoryData } from '../../domain/ports/repository.ports'

/**
 * Controlador para la creación de repositorios
 * @class CreateRepositoryController
 */
export class CreateRepositoryController {
  private readonly repository: CreateRepositoryRepository
  private readonly createRepositoryUseCase: CreateRepositoryUseCase

  /**
   * Constructor del controlador de creación de repositorios
   */
  constructor() {
    this.repository = new CreateRepositoryRepository()
    this.createRepositoryUseCase = new CreateRepositoryUseCase(this.repository)
  }

  /**
   * Crea un nuevo repositorio
   * @param {CreateRepositoryData} data - Datos del repositorio a crear
   * @returns {Promise<RepositoryEntity>} Repositorio creado
   */
  public async createRepository(data: CreateRepositoryData): Promise<RepositoryEntity> {
    return await this.createRepositoryUseCase.createRepository(data)
  }
} 
