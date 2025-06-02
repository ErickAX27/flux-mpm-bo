import { AuthLoginUseCase } from '../../application/auth-login/auth-login.usecase'
import { AuthEntity } from '../../domain/entities/auth.entity'
import { LoginRepository } from '../repositories/login.repository'

/**
 * Controlador específico para el inicio de sesión
 * Maneja la operación de autenticación y coordina la comunicación entre la capa de aplicación y la infraestructura
 */
export class LoginController {
  private readonly repository: LoginRepository
  private readonly authLoginUseCase: AuthLoginUseCase

  /**
   * Constructor del controlador de inicio de sesión
   * Inicializa el repositorio y el caso de uso necesario
   */
  constructor() {
    this.repository = new LoginRepository()
    this.authLoginUseCase = new AuthLoginUseCase(this.repository)
  }

  /**
   * Realiza el proceso de inicio de sesión
   * @param {string} email Correo electrónico del usuario
   * @param {string} password Contraseña del usuario
   * @returns {Promise<AuthEntity>} Promesa con la entidad de autenticación tras el inicio de sesión
   */
  public async login(email: string, password: string): Promise<AuthEntity> {
    const credentials = { email, password }
    const authEntity = new AuthEntity({ credentials })
    const newAuthEntity = await this.authLoginUseCase.run(authEntity)
    return newAuthEntity
  }
} 
