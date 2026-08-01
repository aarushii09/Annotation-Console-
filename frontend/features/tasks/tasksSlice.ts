// features/tasks/tasksSlice.ts

import {
    createEntityAdapter,
    createSlice,
    PayloadAction,
} from "@reduxjs/toolkit";

import { Task } from "../../types/task";

export const tasksAdapter = createEntityAdapter<Task>({
    sortComparer: (a, b) => b.updatedAt - a.updatedAt,
});

const initialState = tasksAdapter.getInitialState({
    loading: false,
    error: null as string | null,

    search: "",
    statusFilter: "all",
    sortBy: "updatedAt",
    page: 1,
    pageSize: 10,


});

const tasksSlice = createSlice({
    name: "tasks",

    initialState,

    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },

        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },

        setTasks(state, action: PayloadAction<Task[]>) {
            tasksAdapter.setAll(state, action.payload);
        },

        addTask(state, action: PayloadAction<Task>) {
            tasksAdapter.addOne(state, action.payload);
        },

        updateTask(state, action: PayloadAction<Task>) {
            tasksAdapter.upsertOne(state, action.payload);
        },

        removeTask(state, action: PayloadAction<string>) {
            tasksAdapter.removeOne(state, action.payload);
        },

        setSearch(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setStatusFilter(state, action: PayloadAction<string>) {
            state.statusFilter = action.payload;
        },

        setSortBy(state, action: PayloadAction<string>) {
            state.sortBy = action.payload;
        },

        setPage(state, action: PayloadAction<number>) {
            state.page = action.payload;
        },
    },
});

export const {
  setLoading,
  setError,
  setTasks,
  addTask,
  updateTask,
  removeTask,
  setSearch,
  setStatusFilter,
  setSortBy,
  setPage,
} = tasksSlice.actions;

export default tasksSlice.reducer;