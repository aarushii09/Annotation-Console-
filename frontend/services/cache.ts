import localforage from "localforage";
import { Task } from "../types/task";

const CACHE_KEY = "tasks";

export async function saveTasks(tasks: Task[]) {
  await localforage.setItem(CACHE_KEY, tasks);
}

export async function loadCachedTasks(): Promise<Task[]> {
  return (await localforage.getItem<Task[]>(CACHE_KEY)) ?? [];
}