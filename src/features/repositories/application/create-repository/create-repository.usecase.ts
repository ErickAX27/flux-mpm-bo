import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { CreateRepositoryPort, CreateRepositoryData } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para crear repositorios
 * @class CreateRepositoryUseCase
 */
export class CreateRepositoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateRepositoryPort} repository - Repositorio que implementa el puerto de creación
   */
  constructor(private readonly repository: CreateRepositoryPort) {}

  /**
   * Crea un nuevo repositorio
   * @param {CreateRepositoryData} data - Datos del repositorio a crear
   * @returns {Promise<RepositoryEntity>} Repositorio creado
   */
  async createRepository(data: CreateRepositoryData): Promise<RepositoryEntity> {
    return await this.repository.createRepository(data)
  }
} 
