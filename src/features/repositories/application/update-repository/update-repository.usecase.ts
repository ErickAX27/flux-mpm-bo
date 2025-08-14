import type { RepositoryEntity } from '../../domain/entities/repository.entity'
import type { UpdateRepositoryPort, UpdateRepositoryData } from '../../domain/ports/repository.ports'

/**
 * Caso de uso para actualizar repositorios
 * @class UpdateRepositoryUseCase
 */
export class UpdateRepositoryUseCase {
  /**
   * Constructor del caso de uso
   * @param {UpdateRepositoryPort} repository - Repositorio que implementa el puerto de actualización
   */
  constructor(private readonly repository: UpdateRepositoryPort) {}

  /**
   * Actualiza un repositorio existente
   * @param {number} id - ID del repositorio a actualizar
   * @param {UpdateRepositoryData} data - Datos del repositorio a actualizar
   * @returns {Promise<RepositoryEntity>} Repositorio actualizado
   */
  async updateRepository(id: number, data: UpdateRepositoryData): Promise<RepositoryEntity> {
    return await this.repository.updateRepository(id, data)
  }
} 
