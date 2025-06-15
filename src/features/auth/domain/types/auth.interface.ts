import type { AuthLoginCredentialsVO } from '../value-objects/auth-login-credentials.vo'

/**
 * @interface
 * Estructura de datos para la autenticación.
 * <br/>
 * Contiene las propiedades necesarias para el proceso de autenticación.
 */
export interface IAuth {
  /**
   * Credenciales de inicio de sesión del usuario
   */
  readonly credentials?: AuthLoginCredentialsVO;
  readonly user?: {
    email: string;
    [key: string]: unknown;
  };
  readonly token?: string;
  readonly isAuthenticated?: boolean;
}
