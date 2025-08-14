import type { BranchEntity } from '../entities/branch.entity'

export interface CreateBranchData {
  name: string
  isDefault: boolean
  isProtected: boolean
  repositoryId: number
  taskId: number
  baseBranchId: number
}

export interface ReadBranchPort {
  getBranches(repositoryId?: number, taskId?: number): Promise<BranchEntity[]>
}

export interface CreateBranchPort {
  createBranch(data: CreateBranchData): Promise<BranchEntity>
}

export interface DeleteBranchPort {
  deleteBranch(id: number): Promise<void>
} 
