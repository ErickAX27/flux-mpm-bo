import type { DeveloperEntity } from '../../domain/entities/developer.entity'
import type { CreateDeveloperPort } from '../../domain/ports/developer.ports'

/**
 * Caso de uso para crear un nuevo desarrollador en el sistema
 * @class CreateDeveloperUseCase
 * @description Maneja la lógica de negocio para la creación de nuevos desarrolladores
 */
export class CreateDeveloperUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateDeveloperPort} repository - Repositorio que implementa el puerto de creación de desarrolladores
   */
  constructor(private readonly repository: CreateDeveloperPort) {}

  /**
   * Ejecuta el caso de uso para crear un desarrollador
   * @param {Omit<DeveloperEntity, 'id'>} data - Datos del desarrollador a crear
   * @returns {Promise<DeveloperEntity>} Promesa que se resuelve con el desarrollador creado
   */
  async run(data: Omit<DeveloperEntity, 'id'>): Promise<DeveloperEntity> {
    return await this.repository.createDeveloper(data)
  }
}
