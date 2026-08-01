// types/task.ts

export type TaskType =
  | "image"
  | "audio"
  | "text"
  | "unknown";

export type TaskStatus =
  | "todo"
  | "in_progress"
  | "done"
  | "blocked"
  | "qa"
  | "unknown";

export interface User {
  id: string;
  name: string;
}

export interface TaskMeta {
  priority?: string;
  note?: string;
}

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  status: TaskStatus;
  assignee?: User;
  annotationCount: number;
  updatedAt: number;
  meta: TaskMeta;
}