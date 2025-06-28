import type { DeveloperEntity } from '../entities/developer.entity'

/**
 * Puerto para obtener desarrolladores (con paginación y búsqueda)
 */
export interface ReadDeveloperPort {
  /**
   * Obtiene una lista de desarrolladores con paginación y filtro por nombre
   * @param {number} page Página actual
   * @param {number} limit Cantidad por página
   * @param {string} [search] Filtro por nombre
   * @param {number} [workspaceId] ID del workspace
   * @returns {Promise<{ data: DeveloperEntity[]; total: number; }>} Desarrolladores y total
   */
  getDevelopers(
    page: number,
    limit: number,
    search?: string,
    workspaceId?: number
  ): Promise<{ data: DeveloperEntity[]; total: number }>;
}

/**
 * Puerto para crear un desarrollador
 */
export interface CreateDeveloperPort {
  /**
   * Crea un nuevo desarrollador
   * @param {Omit<DeveloperEntity, 'id'>} data Datos del desarrollador
   * @returns {Promise<DeveloperEntity>} Desarrollador creado
   */
  createDeveloper(data: Omit<DeveloperEntity, 'id'>): Promise<DeveloperEntity>;
}

/**
 * Puerto para actualizar un desarrollador
 */
export interface UpdateDeveloperPort {
  /**
   * Actualiza un desarrollador existente
   * @param {number} id ID del desarrollador
   * @param {Partial<Omit<DeveloperEntity, 'id'>>} data Datos a actualizar
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado
   */
  updateDeveloper(id: number, data: Partial<Omit<DeveloperEntity, 'id'>>): Promise<DeveloperEntity>;
}

/**
 * Puerto para eliminar un desarrollador
 */
export interface DeleteDeveloperPort {
  /**
   * Elimina un desarrollador por ID
   * @param {number} id ID del desarrollador
   * @returns {Promise<void>} Sin retorno
   */
  deleteDeveloper(id: number): Promise<void>;
}

/**
 * Puerto para verificar email en Asana
 */
export interface VerifyAsanaEmailPort {
  /**
   * Verifica si un email existe en Asana
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<{ exists: boolean; message: string }>} Resultado de la verificación
   */
  verifyEmail(developerId: number): Promise<{ exists: boolean; message: string }>;
}

/**
 * Puerto para obtener cuenta de Asana
 */
export interface GetAsanaAccountPort {
  /**
   * Obtiene la cuenta de Asana para un desarrollador
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<DeveloperEntity>} Desarrollador actualizado con asanaAccountGid
   */
  getAsanaAccount(developerId: number): Promise<DeveloperEntity>;
}
