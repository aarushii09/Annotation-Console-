// utils/normalize.ts

import { RawTask } from "../types/api";
import { Task, TaskStatus, TaskType, User } from "../types/task";

function normalizeType(type: unknown): TaskType {
  if (typeof type !== "string") return "unknown";

  switch (type.toLowerCase()) {
    case "image":
      return "image";
    case "audio":
      return "audio";
    case "text":
      return "text";
    default:
      return "unknown";
  }
}

function normalizeStatus(status: unknown): TaskStatus {
  if (typeof status !== "string") return "unknown";

  switch (status.toLowerCase()) {
    case "todo":
      return "todo";

    case "inprogress":
    case "in_progress":
      return "in_progress";

    case "done":
      return "done";

    case "blocked":
      return "blocked";

    case "qa":
      return "qa";

    default:
      return "unknown";
  }
}

function normalizeAnnotationCount(value: unknown): number {
  if (typeof value === "number") return value;

  if (typeof value === "string") {
    const parsed = Number(value);
    return isNaN(parsed) ? 0 : parsed;
  }

  return 0;
}

function normalizeUpdatedAt(value: unknown): number {
  if (typeof value === "number") return value;

  if (typeof value === "string") {
    const parsed = Date.parse(value);

    if (!isNaN(parsed)) {
      return parsed;
    }
  }

  return Date.now();
}

function normalizeAssignee(value: unknown): User | undefined {
  if (!value || typeof value !== "object") {
    return undefined;
  }

  const assignee = value as User;

  if (!assignee.id || !assignee.name) {
    return undefined;
  }

  return assignee;
}

export function normalizeTask(raw: RawTask): Task {
  return {
    id: String(raw.id),
    title: String(raw.title),

    type: normalizeType(raw.type),

    status: normalizeStatus(raw.status),

    assignee: normalizeAssignee(raw.assignee),

    annotationCount: normalizeAnnotationCount(raw.annotationCount),

    updatedAt: normalizeUpdatedAt(raw.updatedAt),

    meta:
      typeof raw.meta === "object" && raw.meta !== null
        ? (raw.meta as Task["meta"])
        : {},
  };
}