import type { LogoutPort } from '../../domain/ports/auth.ports'

/**
 * Caso de uso para el cierre de sesión
 * Coordina la lógica de negocio para el proceso de cierre de sesión
 */
export class AuthLogoutUseCase {
  /**
   * Constructor del caso de uso
   * @param {LogoutPort} repository Repositorio que implementa las operaciones de cierre de sesión
   */
  constructor(private readonly repository: LogoutPort) {}

  /**
   * Ejecuta el caso de uso de cierre de sesión
   * @returns {Promise<void>} Promesa que se resuelve cuando el cierre de sesión se completa
   */
  async run(): Promise<void> {
    await this.repository.logout()
  }
}
