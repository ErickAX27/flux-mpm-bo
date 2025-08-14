import type { RepositoryEntity } from '../entities/repository.entity'

export interface GitLabRemoteRepository {
  id: number
  name: string
  path: string
  description: string
  visibility: string
  webUrl: string
  sshUrlToRepo: string
  httpUrlToRepo: string
  createdAt: string
  lastActivityAt: string
}

export interface CreateRepositoryData {
  name: string
  description: string
  projectId: number
  groupId: number
  gitlabId?: number // Opcional: solo para repositorios que ya existen en GitLab
  url?: string // Opcional: solo para repositorios que ya existen en GitLab
}

export interface UpdateRepositoryData {
  name: string
  description: string
}

export interface DispatchProjectData {
  projectId: number
  groupId: number
}

export interface SyncBranchesResponse {
  message: string
  data: {
    synced: number
    created: number
    updated: number
  }
}

export interface DeveloperRepository {
  id: number
  repositoryId: number
  developerId: number
  role: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
  expirationDate: string | null
}

export interface AddDeveloperData {
  developerId: number
  role: string
  expirationDate?: string
}

export interface ReadRepositoryPort {
  getRepositories(projectId: number): Promise<RepositoryEntity[]>
  getGitLabRepositories(groupId: number): Promise<GitLabRemoteRepository[]>
  getGitLabRepositoriesByGroup(groupGitlabId: number): Promise<GitLabRemoteRepository[]>
}

export interface CreateRepositoryPort {
  createRepository(data: CreateRepositoryData): Promise<RepositoryEntity>
}

export interface UpdateRepositoryPort {
  updateRepository(id: number, data: UpdateRepositoryData): Promise<RepositoryEntity>
}

export interface DeleteRepositoryPort {
  deleteRepository(id: number): Promise<void>
}

export interface DispatchProjectPort {
  dispatchProject(data: DispatchProjectData): Promise<void>
}

export interface SyncBranchesPort {
  syncBranches(id: number): Promise<SyncBranchesResponse>
}

export interface GetDeveloperRepositoriesPort {
  getDeveloperRepositories(): Promise<DeveloperRepository[]>
}

export interface AddDeveloperToRepositoryPort {
  addDeveloperToRepository(repositoryId: number, data: AddDeveloperData): Promise<void>
}

export interface RemoveDeveloperFromRepositoryPort {
  removeDeveloperFromRepository(repositoryId: number, developerId: number): Promise<void>
} 
