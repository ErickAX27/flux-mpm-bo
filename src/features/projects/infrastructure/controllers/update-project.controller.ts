import { UpdateProjectUseCase } from '../../application/update-project/update-project.usecase'
import { UpdateProjectRepository } from '../repositories/update-project.repository'
import type { ProjectEntity } from '../../domain/entities/project.entity'

/**
 * Controlador para la actualización de proyectos
 * Coordina la operación de actualización y la comunicación entre la capa de aplicación y la infraestructura
 * @class UpdateProjectController
 */
export class UpdateProjectController {
  private readonly repository: UpdateProjectRepository
  private readonly updateProjectUseCase: UpdateProjectUseCase

  /**
   * Constructor del controlador de actualización de proyectos
   */
  constructor() {
    this.repository = new UpdateProjectRepository()
    this.updateProjectUseCase = new UpdateProjectUseCase(this.repository)
  }

  /**
   * Actualiza un proyecto existente
   * @param {number} id ID del proyecto a actualizar
   * @param {Partial<Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>>} data Datos a actualizar del proyecto
   * @returns {Promise<ProjectEntity>} Promesa que se resuelve con el proyecto actualizado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API (ej. validación 422)
   */
  public async updateProject(
    id: number,
    data: Partial<
      Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>
    >
  ): Promise<ProjectEntity> {
    return await this.updateProjectUseCase.run(id, data)
  }

  /**
   * Actualiza el campo autoSync de un proyecto existente
   * @param {number} id - ID del proyecto a actualizar
   * @param {number} autoSync - Valor de auto sincronización (1 o 0)
   * @returns {Promise<{ id: number; autoSync: number }>} Promesa que resuelve con el id y el valor actualizado de autoSync
   */
  public async updateAutoSync(id: number, autoSync: number): Promise<{ id: number; autoSync: number }> {
    return await this.updateProjectUseCase.runAutoSync(id, autoSync)
  }
}
