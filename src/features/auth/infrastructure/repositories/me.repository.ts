import axios from 'axios'
import { AuthEntity } from '../../domain/entities/auth.entity'
import type { MePort } from '../../domain/ports/auth.ports'

const api = axios.create({
  baseURL: 'http://localhost:3333/api/v1',
  headers: {
    contentType: 'application/json',
    accept: 'application/json'
  }
})

api.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

/**
 * Repositorio específico para operaciones de obtención del usuario actual
 * Implementa la comunicación con la API para obtener el usuario autenticado
 */
export class MeRepository implements MePort {
  /**
   * Obtiene el usuario actualmente autenticado mediante una llamada a la API
   * @returns {Promise<AuthEntity | null>} Promesa con la entidad de autenticación del usuario actual o null si no hay usuario autenticado
   * @throws {Error} Si ocurre algún error durante la comunicación con la API
   */
  async getCurrentUser(): Promise<AuthEntity | null> {
    try {
      const response = await api.get('/auth/me')
      if (!response.data) {
        return null
      }
      return new AuthEntity(response.data.properties)
    } catch (error) {
      throw error
    }
  }
} 
