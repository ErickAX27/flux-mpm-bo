import type { AuthEntity } from '../entities/auth.entity'

/**
 * Interfaz que define el puerto para operaciones de inicio de sesión
 */
export interface LoginPort {
  /**
   * Autentica a un usuario con las credenciales proporcionadas
   * @param {AuthEntity} credentials Las credenciales de inicio de sesión
   * @returns {Promise<AuthEntity>} Una promesa que se resuelve con el usuario autenticado
   * @throws {Error} Si las credenciales son inválidas
   */
  login(credentials: AuthEntity): Promise<AuthEntity>;
}

/**
 * Interfaz que define el puerto para operaciones de cierre de sesión
 */
export interface LogoutPort {
  /**
   * Cierra la sesión del usuario actual
   * @returns {Promise<void>} Una promesa que se resuelve cuando el cierre de sesión se completa
   */
  logout(): Promise<void>;
}

/**
 * Interfaz que define el puerto para operaciones de obtención del usuario actual
 */
export interface MePort {
  /**
   * Obtiene el usuario actualmente autenticado
   * @returns {Promise<AuthEntity | null>} Una promesa que se resuelve con el usuario actual o null si no está autenticado
   */
  getCurrentUser(): Promise<AuthEntity | null>;
}

/**
 * Interfaz que define el puerto para operaciones de recuperación de contraseña
 */
export interface PassRecoveryPort {
  /**
   * Envía una solicitud de recuperación de contraseña
   * @param {string} email Correo electrónico del usuario
   * @returns {Promise<void>} Una promesa que se resuelve cuando la solicitud se completa
   */
  passRecovery(email: string): Promise<void>;
}

/**
 * Interfaz que define todos los puertos de autenticación
 * @deprecated Use specific ports instead
 */
export interface AuthPorts extends LoginPort, LogoutPort, MePort, PassRecoveryPort {}
