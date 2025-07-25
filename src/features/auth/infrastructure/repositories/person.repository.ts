import { createAxiosInstance } from '../../../../shared/infrastructure/config/axios.config'

const api = createAxiosInstance('people')

/**
 * Interfaz que define la estructura de una persona en el sistema
 * @interface Person
 */
export interface Person {
  /** ID único de la persona */
  id: number;
  /** Nombre(s) de la persona */
  firstName: string;
  /** Apellido paterno de la persona */
  lastName: string;
  /** Apellido materno de la persona (opcional) */
  secondLastName: string | null;
  /** CURP de la persona (opcional) */
  curp: string | null;
  /** RFC de la persona (opcional) */
  rfc: string | null;
  /** Número de teléfono de la persona */
  phone: string;
  /** Correo electrónico personal de la persona */
  personalEmail: string;
  /** Fecha de nacimiento de la persona */
  birthdate: string;
  /** Fecha de creación del registro */
  createdAt: string;
  /** Fecha de última actualización del registro */
  updatedAt: string;
  /** Fecha de eliminación del registro (si aplica) */
  deletedAt: string | null;
}

/**
 * Repositorio para manejar las operaciones relacionadas con personas
 * @class PersonRepository
 * @description Implementa las operaciones de persistencia para la entidad Person
 */
export class PersonRepository {
  /**
   * Obtiene una persona por su ID
   * @param {number} id - ID de la persona a buscar
   * @returns {Promise<Person>} Promesa que se resuelve con los datos de la persona
   * @throws {Error} Si la persona no es encontrada o hay un error en la petición
   */
  async getPersonById(id: number): Promise<Person> {
    try {
      const response = await api.get(`/${id}`)
      if (!response.data) {
        throw new Error(`Persona con ID ${id} no encontrada`)
      }
      return response.data
    } catch (error) {
      throw error
    }
  }

  /**
   * Crea una nueva persona
   * @param {Omit<Person, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>} data - Datos de la persona a crear
   * @returns {Promise<Person>} Promesa que se resuelve con la persona creada
   */
  async createPerson(
    data: Omit<Person, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>
  ): Promise<Person> {
    try {
      const response = await api.post('/', data)
      return response.data
    } catch (error) {
      throw error
    }
  }

  /**
   * Elimina una persona por su ID
   * @param {number} id - ID de la persona a eliminar
   * @returns {Promise<void>} Promesa que se resuelve cuando la persona es eliminada
   */
  async deletePerson(id: number): Promise<void> {
    try {
      await api.delete(`/${id}`)
    } catch (error) {
      throw error
    }
  }

  /**
   * Actualiza una persona por su ID
   * @param {number} id - ID de la persona a actualizar
   * @param {Partial<Person>} data - Datos a actualizar
   * @returns {Promise<Person>} Promesa que se resuelve con la persona actualizada
   */
  async updatePerson(id: number, data: Partial<Person>): Promise<Person> {
    try {
      const response = await api.put(`/${id}`, data)
      return response.data
    } catch (error) {
      throw error
    }
  }
}
