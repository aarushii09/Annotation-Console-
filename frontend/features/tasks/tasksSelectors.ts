import { createSelector } from "@reduxjs/toolkit";
import { tasksAdapter } from "./tasksSlice";
import { RootState } from "../../store/store";

const selectors = tasksAdapter.getSelectors(
  (state: RootState) => state.tasks
);

export const selectAllTasks = selectors.selectAll;

export const selectVisibleTasks = createSelector(
  [
    selectAllTasks,
    (state: RootState) => state.tasks.search,
    (state: RootState) => state.tasks.statusFilter,
    (state: RootState) => state.tasks.sortBy,
    (state: RootState) => state.tasks.page,
    (state: RootState) => state.tasks.pageSize,
  ],
  (tasks, search, statusFilter, sortBy, page, pageSize) => {
    let filtered = [...tasks];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          task.id.toLowerCase().includes(q)
      );
    }

    // Status Filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (task) => task.status === statusFilter
      );
    }

    // Sort
    switch (sortBy) {
      case "title":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "annotationCount":
        filtered.sort(
          (a, b) => b.annotationCount - a.annotationCount
        );
        break;

      default:
        filtered.sort(
          (a, b) => b.updatedAt - a.updatedAt
        );
    }

    // Pagination
    const start = (page - 1) * pageSize;

    return filtered.slice(start, start + pageSize);
  }
);

export const selectTotalTasks = createSelector(
  [
    selectAllTasks,
    (state: RootState) => state.tasks.search,
    (state: RootState) => state.tasks.statusFilter,
  ],
  (tasks, search, statusFilter) => {
    let filtered = [...tasks];

    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          task.id.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (task) => task.status === statusFilter
      );
    }

    return filtered.length;
  }
);