import type { ProjectEntity } from '../../domain/entities/project.entity'
import type { CreateProjectPort } from '../../domain/ports/project.ports'

/**
 * Caso de uso para crear un nuevo proyecto en el sistema
 * @class CreateProjectUseCase
 * @description Maneja la lógica de negocio para la creación de nuevos proyectos
 */
export class CreateProjectUseCase {
  /**
   * Constructor del caso de uso
   * @param {CreateProjectPort} repository - Repositorio que implementa el puerto de creación de proyectos
   */
  constructor(private readonly repository: CreateProjectPort) {}

  /**
   * Ejecuta el caso de uso para crear un proyecto
   * @param {Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>} data - Datos del proyecto a crear
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto creado
   */
  async run(data: Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>): Promise<ProjectEntity> {
    return await this.repository.createProject(data)
  }
}
