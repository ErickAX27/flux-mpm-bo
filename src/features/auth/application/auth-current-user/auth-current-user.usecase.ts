import type { AuthEntity } from '../../domain/entities/auth.entity'
import type { MePort } from '../../domain/ports/auth.ports'

/**
 * Caso de uso para obtener el usuario actual
 * Coordina la lógica de negocio para obtener el usuario autenticado
 */
export class AuthCurrentUserUseCase {
  /**
   * Constructor del caso de uso
   * @param {MePort} repository Repositorio que implementa las operaciones de obtención del usuario actual
   */
  constructor(private readonly repository: MePort) {}

  /**
   * Ejecuta el caso de uso de obtención del usuario actual
   * @returns {Promise<AuthEntity | null>} Promesa con la entidad de autenticación del usuario actual o null si no hay usuario autenticado
   */
  async run(): Promise<AuthEntity | null> {
    return await this.repository.getCurrentUser()
  }
}
