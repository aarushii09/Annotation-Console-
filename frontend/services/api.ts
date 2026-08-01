// services/api.ts

import { normalizeTask } from "../utils/normalize";
import { Task } from "../types/task";
import { TasksResponse } from "../types/api";

const BASE_URL = "http://localhost:4000";

export async function fetchTasks(
  page = 1,
  pageSize = 20
): Promise<{
  tasks: Task[];
  total: number;
  page: number;
  pageSize: number;
}> {
  const response = await fetch(
    `${BASE_URL}/api/tasks?page=${page}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const data: TasksResponse = await response.json();

  return {
    tasks: data.items.map(normalizeTask),
    total: data.total,
    page: data.page,
    pageSize: data.pageSize,
  };
}