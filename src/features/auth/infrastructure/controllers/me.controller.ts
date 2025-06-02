import { AuthCurrentUserUseCase } from '../../application/auth-current-user/auth-current-user.usecase'
import type { AuthEntity } from '../../domain/entities/auth.entity'
import { MeRepository } from '../repositories/me.repository'

/**
 * Controlador específico para obtener el usuario actual
 * Maneja la operación de obtención del usuario autenticado y coordina la comunicación entre la capa de aplicación y la infraestructura
 */
export class MeController {
  private readonly repository: MeRepository
  private readonly authCurrentUserUseCase: AuthCurrentUserUseCase

  /**
   * Constructor del controlador de usuario actual
   * Inicializa el repositorio y el caso de uso necesario
   */
  constructor() {
    this.repository = new MeRepository()
    this.authCurrentUserUseCase = new AuthCurrentUserUseCase(this.repository)
  }

  /**
   * Obtiene el usuario actualmente autenticado
   * @returns {Promise<AuthEntity | null>} Promesa con la entidad de autenticación del usuario actual o null si no hay usuario autenticado
   */
  public async getCurrentUser(): Promise<AuthEntity | null> {
    const currentUser = await this.authCurrentUserUseCase.run()
    return currentUser
  }
} 
