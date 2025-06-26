import { VerifyAsanaEmailUseCase } from '../../application/verify-asana-email/verify-asana-email.usecase'
import { VerifyAsanaEmailRepository } from '../repositories/verify-asana-email.repository'

/**
 * Controlador para verificar email en Asana
 * @class VerifyAsanaEmailController
 */
export class VerifyAsanaEmailController {
  private readonly verifyAsanaEmailUseCase: VerifyAsanaEmailUseCase

  /**
   * Constructor del controlador
   * Inicializa el repositorio y el caso de uso
   */
  constructor() {
    const verifyAsanaEmailRepository = new VerifyAsanaEmailRepository()
    this.verifyAsanaEmailUseCase = new VerifyAsanaEmailUseCase(verifyAsanaEmailRepository)
  }

  /**
   * Verifica si un email existe en Asana
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<{ exists: boolean; message: string }>} Resultado de la verificación
   */
  async verifyEmail(developerId: number): Promise<{ exists: boolean; message: string }> {
    return await this.verifyAsanaEmailUseCase.execute(developerId)
  }
} 
