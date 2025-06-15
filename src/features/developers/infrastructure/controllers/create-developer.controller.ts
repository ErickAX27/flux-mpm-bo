import { CreateDeveloperUseCase } from '../../application/create-developer/create-developer.usecase'
import { CreateDeveloperRepository } from '../repositories/create-developer.repository'
import type { DeveloperEntity } from '../../domain/entities/developer.entity'

/**
 * Controlador para la creación de desarrolladores
 * Coordina la operación de creación y la comunicación entre la capa de aplicación y la infraestructura
 * @class CreateDeveloperController
 */
export class CreateDeveloperController {
  private readonly repository: CreateDeveloperRepository
  private readonly createDeveloperUseCase: CreateDeveloperUseCase

  /**
   * Constructor del controlador de creación de desarrolladores
   */
  constructor() {
    this.repository = new CreateDeveloperRepository()
    this.createDeveloperUseCase = new CreateDeveloperUseCase(this.repository)
  }

  /**
   * Crea un nuevo desarrollador
   * @param {Omit<DeveloperEntity, 'id'>} data Datos del desarrollador a crear
   * @returns {Promise<DeveloperEntity>} Promesa que se resuelve con el desarrollador creado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async createDeveloper(data: Omit<DeveloperEntity, 'id'>): Promise<DeveloperEntity> {
    return await this.createDeveloperUseCase.run(data)
  }
}
