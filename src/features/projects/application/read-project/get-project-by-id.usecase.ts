import type { ProjectEntity } from '../../domain/entities/project.entity'
import type { GetProjectByIdPort } from '../../domain/ports/project.ports'

/**
 * Caso de uso para obtener un proyecto específico por su ID
 * @class GetProjectByIdUseCase
 * @description Maneja la lógica de negocio para la obtención de un proyecto específico
 */
export class GetProjectByIdUseCase {
  /**
   * Constructor del caso de uso
   * @param {GetProjectByIdPort} repository - Repositorio que implementa el puerto de obtención de proyectos por ID
   */
  constructor(private readonly repository: GetProjectByIdPort) {}

  /**
   * Ejecuta el caso de uso para obtener un proyecto por ID
   * @param {number} id - ID del proyecto a obtener
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto encontrado
   */
  async run(id: number): Promise<ProjectEntity> {
    return await this.repository.getProjectById(id)
  }
}
