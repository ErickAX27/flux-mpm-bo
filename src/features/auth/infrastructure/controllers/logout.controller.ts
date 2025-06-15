import { AuthLogoutUseCase } from '../../application/auth-logout/auth-logout.usecase'
import { LogoutRepository } from '../repositories/logout.repository'

/**
 * Controlador específico para el cierre de sesión
 * Maneja la operación de cierre de sesión y coordina la comunicación entre la capa de aplicación y la infraestructura
 */
export class LogoutController {
  private readonly repository: LogoutRepository
  private readonly authLogoutUseCase: AuthLogoutUseCase

  /**
   * Constructor del controlador de cierre de sesión
   * Inicializa el repositorio y el caso de uso necesario
   */
  constructor() {
    this.repository = new LogoutRepository()
    this.authLogoutUseCase = new AuthLogoutUseCase(this.repository)
  }

  /**
   * Realiza el proceso de cierre de sesión
   * @returns {Promise<void>} Promesa que se resuelve cuando el cierre de sesión se completa
   */
  public async logout(): Promise<void> {
    await this.authLogoutUseCase.run()
    if (typeof window !== 'undefined') {
      localStorage.removeItem('loginTime')
    }
  }
}
