import type { AuthEntity } from '../../domain/entities/auth.entity'
import type { LoginPort } from '../../domain/ports/auth.ports'

/**
 * Caso de uso para el inicio de sesión
 * Coordina la lógica de negocio para el proceso de autenticación
 */
export class AuthLoginUseCase {
  /**
   * Constructor del caso de uso
   * @param {LoginPort} repository Repositorio que implementa las operaciones de inicio de sesión
   */
  constructor(private readonly repository: LoginPort) {}

  /**
   * Ejecuta el caso de uso de inicio de sesión
   * @param {AuthEntity} authEntity Entidad de autenticación con las credenciales
   * @returns {Promise<AuthEntity>} Promesa con la entidad de autenticación actualizada
   */
  async run(authEntity: AuthEntity): Promise<AuthEntity> {
    return await this.repository.login(authEntity)
  }
}
