import type { ProjectEntity } from '../../domain/entities/project.entity'
import type { UpdateProjectPort } from '../../domain/ports/project.ports'

/**
 * Caso de uso para actualizar un proyecto existente
 * @class UpdateProjectUseCase
 * @description Maneja la lógica de negocio para la actualización de proyectos existentes
 */
export class UpdateProjectUseCase {
  /**
   * Constructor del caso de uso
   * @param {UpdateProjectPort} repository - Repositorio que implementa el puerto de actualización de proyectos
   */
  constructor(private readonly repository: UpdateProjectPort) {}

  /**
   * Ejecuta el caso de uso para actualizar un proyecto
   * @param {number} id - ID del proyecto a actualizar
   * @param {Partial<Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>>} data - Datos a actualizar del proyecto
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto actualizado
   */
  async run(
    id: number,
    data: Partial<
      Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>
    >
  ): Promise<ProjectEntity> {
    return await this.repository.updateProject(id, data)
  }
}
