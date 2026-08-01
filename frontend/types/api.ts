// types/api.ts

export interface RawTask {
  id: unknown;
  title: unknown;
  type: unknown;
  status: unknown;
  assignee: unknown;
  annotationCount: unknown;
  updatedAt: unknown;
  meta: unknown;
}

export interface TasksResponse {
  page: number;
  pageSize: number;
  total: number;
  items: RawTask[];
}