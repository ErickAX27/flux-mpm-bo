import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

export interface GitLabGroup {
  id: number
  name: string
  gitlabId: number
  path: string
  description: string | null
  visibility: string
  parentGroupId: number | null
  workspaceId: number
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  children?: GitLabGroup[]
  workspace: {
    id: number
    name: string
    workspaceGid: string
    userId: number
  }
}

export interface GitLabRemoteGroup {
  id: number
  webUrl: string
  name: string
  path: string
  description: string
  visibility: string
  parentId: number | null
  subgroups: GitLabRemoteGroup[]
}

export interface GitLabGroupsResponse {
  groups: GitLabRemoteGroup[]
}

export interface CreateGitLabGroupData {
  name: string
  description: string
  visibility: string
  parentGroupId: number | null
  workspaceId: number
  gitlabId?: number // Opcional: solo para grupos que ya existen en GitLab (importación)
}

export interface UpdateGitLabGroupData {
  name: string
  description: string
  visibility: string
}

export class GitLabPageController {
  private readonly api: ReturnType<typeof createAxiosInstance>

  constructor() {
    this.api = createAxiosInstance('')
  }

  async getGitLabGroups(workspaceId: number): Promise<GitLabGroup[]> {
    const res = await this.api.get(`/gitlab-groups?workspaceId=${workspaceId}`)
    return res.data
  }

  async createGitLabGroup(groupData: CreateGitLabGroupData): Promise<GitLabGroup> {
    console.error('Creando grupo con datos:', groupData)
    const res = await this.api.post('/gitlab-groups', groupData)
    console.error('Respuesta del servidor:', res.data)
    return res.data
  }

  async updateGitLabGroup(groupId: number, groupData: UpdateGitLabGroupData): Promise<GitLabGroup> {
    console.error('Actualizando grupo con datos:', groupData)
    const res = await this.api.put(`/gitlab-groups/${groupId}`, groupData)
    console.error('Respuesta del servidor:', res.data)
    return res.data
  }

  async deleteGitLabGroup(groupId: number): Promise<void> {
    console.error('Eliminando grupo:', groupId)
    await this.api.delete(`/gitlab-groups/${groupId}`)
  }

  async getRemoteGitLabGroups(userId: number): Promise<GitLabGroupsResponse> {
    console.error('Obteniendo grupos remotos para userId:', userId)
    const res = await this.api.get(`/gitlab/groups/${userId}`)
    console.error('Respuesta completa de GitLab:', res.data)
    return res.data
  }

  async createGroupsFromRemote(remoteGroups: GitLabGroupsResponse, workspaceId: number, onProgress?: (current: number, total: number) => void): Promise<void> {
    const allGroups: GitLabRemoteGroup[] = []
    
    // Función recursiva para obtener todos los grupos y subgrupos
    const extractAllGroups = (groups: GitLabRemoteGroup[]): void => {
      groups.forEach(group => {
        allGroups.push(group)
        if (group.subgroups && group.subgroups.length > 0) {
          extractAllGroups(group.subgroups)
        }
      })
    }
    
    // Extraer todos los grupos y subgrupos de la respuesta
    extractAllGroups(remoteGroups.groups)
    
    let current = 0
    const total = allGroups.length
    
    // Crear grupos en orden jerárquico (padres primero)
    const sortedGroups = allGroups.sort((a, b) => {
      // Si uno tiene parent y el otro no, el que no tiene parent va primero
      if (a.parentId === null && b.parentId !== null) return -1
      if (a.parentId !== null && b.parentId === null) return 1
      // Si ambos tienen parent, mantener el orden original
      return 0
    })
    
    // Mapa para almacenar los IDs creados (gitlabId -> nuevo ID)
    const createdGroupIds = new Map<number, number>()
    
    for (const group of sortedGroups) {
      try {
        // Determinar el parentGroupId correcto
        let parentGroupId: number | null = null
        
        if (group.parentId !== null) {
          // Buscar el ID creado del padre
          const parentCreatedId = createdGroupIds.get(group.parentId)
          if (parentCreatedId) {
            parentGroupId = parentCreatedId
          } else {
            console.error(`Parent group ${group.parentId} not found for group ${group.name}`)
            continue // Saltar este grupo si no se encontró el padre
          }
        }
        
        // Crear el grupo
        const createdGroup = await this.createGitLabGroup({
          name: group.name,
          description: group.description || '',
          visibility: group.visibility,
          parentGroupId: parentGroupId,
          workspaceId,
          gitlabId: group.id // Incluir el gitlabId para grupos existentes
        })
        
        // Guardar el ID creado para usar como padre de los hijos
        createdGroupIds.set(group.id, createdGroup.id)
        
        current++
        onProgress?.(current, total)
      } catch (error) {
        console.error(`Error creating group ${group.name}:`, error)
        current++
        onProgress?.(current, total)
      }
    }
  }
}
