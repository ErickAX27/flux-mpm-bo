import { ReadWorkspaceController } from '@/src/features/workspaces/infrastructure/controllers/read-workspace.controller'
import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'
import type { ProjectEntity } from '@/src/features/projects/domain/entities/project.entity'
import { ReadProjectController } from '@/src/features/projects/infrastructure/controllers/read-project.controller'

export class AsanaPageController {
  private readonly workspaceController: ReadWorkspaceController
  private readonly asanaApi: ReturnType<typeof createAxiosInstance>
  private readonly readProjectController: ReadProjectController

  constructor() {
    this.workspaceController = new ReadWorkspaceController()
    this.asanaApi = createAxiosInstance('asana')
    this.readProjectController = new ReadProjectController()
  }

  async getAsanaWorkspaces(): Promise<{ gid: string; name: string; resourceType: string }[]> {
    try {
      const res = await this.asanaApi.get('/workspaces')
      return res.data?.workspaces || []
    } catch (error) {
      console.error('Error fetching Asana workspaces:', error)
      // Retornar array vacío en lugar de fallar completamente
      return []
    }
  }

  async getLinkedWorkspaces(userId: number): Promise<{ id: number; name: string; workspaceGid: string; description?: string }[]> {
    try {
      const res = await this.workspaceController.getWorkspaces(userId) as Array<{ id: number; name: string; workspaceGid?: string; description?: string }>
      // Filtrar solo los que tienen workspaceGid
      return res.filter((ws) => !!ws.workspaceGid) as { id: number; name: string; workspaceGid: string; description?: string }[]
    } catch (error) {
      console.error('Error fetching linked workspaces:', error)
      // Retornar array vacío en lugar de fallar completamente
      return []
    }
  }

  async createWorkspace(name: string, gid: string): Promise<void> {
    try {
      await this.workspaceController.createWorkspace(name, gid)
    } catch (error) {
      console.error('Error creating workspace:', error)
      throw error // Re-lanzar para manejo en el componente
    }
  }

  async deleteWorkspace(id: number): Promise<void> {
    try {
      await this.workspaceController.deleteWorkspace(id)
    } catch (error) {
      console.error('Error deleting workspace:', error)
      throw error // Re-lanzar para manejo en el componente
    }
  }

  async getProjects(workspaceId?: number): Promise<ProjectEntity[]> {
    try {
      // Igual que en projects-page.controller: page, limit, search, workspaceId
      const { data } = await this.readProjectController.getProjects(1, 1000, '', workspaceId)
      return data || []
    } catch (error) {
      console.error('Error fetching projects:', error)
      // Retornar array vacío en lugar de fallar completamente
      return []
    }
  }
}
