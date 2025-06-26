import type { VerifyAsanaEmailPort } from '../../domain/ports/developer.ports'

/**
 * Caso de uso para verificar email en Asana
 * @class VerifyAsanaEmailUseCase
 */
export class VerifyAsanaEmailUseCase {
  /**
   * Constructor del caso de uso
   * @param {VerifyAsanaEmailPort} verifyAsanaEmailPort Puerto para verificar email en Asana
   */
  constructor(private readonly verifyAsanaEmailPort: VerifyAsanaEmailPort) {}

  /**
   * Verifica si un email existe en Asana
   * @param {number} developerId ID del desarrollador
   * @returns {Promise<{ exists: boolean; message: string }>} Resultado de la verificación
   */
  async execute(developerId: number): Promise<{ exists: boolean; message: string }> {
    return await this.verifyAsanaEmailPort.verifyEmail(developerId)
  }
} 
