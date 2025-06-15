import type { ProjectEntity } from '../entities/project.entity'

/**
 * Puerto para obtener proyectos (con paginación y búsqueda)
 */
export interface ReadProjectPort {
  /**
   * Obtiene una lista de proyectos con paginación y filtro por nombre
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @returns {Promise<{ data: ProjectEntity[]; total: number; }>} Proyectos y total
   */
  getProjects(
    page: number,
    limit: number,
    search?: string
  ): Promise<{ data: ProjectEntity[]; total: number }>;
}

/**
 * Puerto para crear un proyecto
 */
export interface CreateProjectPort {
  /**
   * Crea un nuevo proyecto
   * @param {Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>} data Datos del proyecto
   * @returns {Promise<ProjectEntity>} Proyecto creado
   */
  createProject(
    data: Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId'>
  ): Promise<ProjectEntity>;
}

/**
 * Puerto para actualizar un proyecto
 */
export interface UpdateProjectPort {
  /**
   * Actualiza un proyecto existente
   * @param {number} id ID del proyecto
   * @param {Partial<Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>>} data Datos a actualizar
   * @returns {Promise<ProjectEntity>} Proyecto actualizado
   */
  updateProject(
    id: number,
    data: Partial<
      Omit<ProjectEntity, 'id' | 'code' | 'uuid' | 'userId' | 'personId' | 'categoryId'>
    >
  ): Promise<ProjectEntity>;
}

/**
 * Puerto para eliminar un proyecto
 */
export interface DeleteProjectPort {
  /**
   * Elimina un proyecto por ID
   * @param {number} id ID del proyecto
   * @returns {Promise<void>} Sin retorno
   */
  deleteProject(id: number): Promise<void>;
}

/**
 * Puerto para obtener un proyecto por ID
 */
export interface GetProjectByIdPort {
  /**
   * Obtiene un proyecto por ID
   * @param {number} id ID del proyecto
   * @returns {Promise<ProjectEntity>} Proyecto
   */
  getProjectById(id: number): Promise<ProjectEntity>;
}
