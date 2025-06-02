import { PassRecoveryRepository } from '../repositories/pass-recovery.repository'

/**
 * Controlador específico para la recuperación de contraseña
 * Maneja la operación de recuperación de contraseña y coordina la comunicación entre la capa de aplicación y la infraestructura
 */
export class PassRecoveryController {
  private readonly repository: PassRecoveryRepository

  /**
   * Constructor del controlador de recuperación de contraseña
   * Inicializa el repositorio necesario
   */
  constructor() {
    this.repository = new PassRecoveryRepository()
  }

  /**
   * Envía una solicitud de recuperación de contraseña
   * @param {string} email Correo electrónico del usuario que solicita la recuperación
   * @returns {Promise<void>} Promesa que se resuelve cuando la solicitud se completa
   */
  public async requestPassRecovery(email: string): Promise<void> {
    await this.repository.passRecovery(email)
  }
} 
