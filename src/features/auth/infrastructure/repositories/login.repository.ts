import axios from 'axios'
import { AuthEntity } from '../../domain/entities/auth.entity'
import type { LoginPort } from '../../domain/ports/auth.ports'

const config = useRuntimeConfig()

const baseApiUrl = config.public.NUXT_BASE_API_URL

const api = axios.create({
  baseURL: baseApiUrl as string,
  headers: {
    contentType: 'application/json',
    accept: 'application/json'
  }
})

/**
 * Repositorio específico para operaciones de inicio de sesión
 * Implementa la comunicación con la API para el inicio de sesión
 */
export class LoginRepository implements LoginPort {
  /**
   * Realiza la autenticación del usuario mediante una llamada a la API
   * @param {AuthEntity} authEntity Entidad de autenticación con las credenciales del usuario
   * @returns {Promise<AuthEntity>} Promesa con la entidad de autenticación actualizada tras el inicio de sesión
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async login(authEntity: AuthEntity): Promise<AuthEntity> {
    try {
      const payload = {
        email: authEntity.props.credentials?.email,
        password: authEntity.props.credentials?.password
      }
      const response = await api.post('/auth/login', payload)
      const { authState, loginCredentials } = response.data.properties
      return new AuthEntity({
        credentials: loginCredentials,
        user: authState.user,
        token: authState.token,
        isAuthenticated: authState.isAuthenticated
      })
    } catch (error) {
      throw error
    }
  }
} 
