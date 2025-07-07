import { createAxiosInstance } from '@/src/shared/infrastructure/config/axios.config'

export interface AsanaLog {
  id: number;
  projectGid: string;
  taskGid: string;
  parentGid: string | null;
  action: string;
  resourceType: string;
  userGid: string;
  details: string;
  eventDate: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  objectiveId: number;
  projectId: number;
  objective?: {
    id: number;
    projectId: number;
    objective: string;
    code: string;
    objectiveGid: string;
    name: string;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
  };
  project?: {
    id: number;
    name: string;
    photo: string | null;
    description: string;
    status: string;
    personId: number;
    categoryId: number;
    code: string;
    projectGid: string;
    workspaceId: number;
    uuid: string;
    userId: number;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export const getAsanaLogs = async (projectId: number | string): Promise<AsanaLog[]> => {
  const axios = createAxiosInstance('asana')
  const { data } = await axios.get('/logs', { params: { projectId } })
  return data.logs || []
}
