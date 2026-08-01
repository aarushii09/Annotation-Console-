"use client";

import { useEffect } from "react";
import {
    ClipboardList,
    Search,
    ImageIcon,
    AudioLines,
    FileText,
    RefreshCw,
    ChevronsUpDown,
    type LucideIcon,
} from "lucide-react";
import { setStatusFilter } from "../features/tasks/tasksSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadTasks } from "../features/tasks/tasksThunks";
import {
    selectVisibleTasks,
    selectTotalTasks,
} from "../features/tasks/tasksSelectors";
import { setSearch } from "../features/tasks/tasksSlice";
import { setPage } from "../features/tasks/tasksSlice";
import { setSortBy } from "../features/tasks/tasksSlice";
import { updateTask } from "../features/tasks/tasksSlice";
import { connectWebSocket } from "../services/websocket";

// ---- Types for styling dictionary lookups ----
interface StatusStyle {
    label: string;
    dot: string;
    pill: string;
}

interface TypeStyle {
    icon: LucideIcon;
    className: string;
}

// ---- Static config with explicit Record<string, ...> index signatures ----
const STATUS_STYLES: Record<string, StatusStyle> = {
    todo: { label: "Todo", dot: "bg-blue-500", pill: "bg-blue-500/15 text-blue-400" },
    in_progress: { label: "In Progress", dot: "bg-amber-500", pill: "bg-amber-500/15 text-amber-400" },
    done: { label: "Done", dot: "bg-emerald-500", pill: "bg-emerald-500/15 text-emerald-400" },
    blocked: { label: "Blocked", dot: "bg-red-500", pill: "bg-red-500/15 text-red-400" },
    qa: { label: "QA", dot: "bg-purple-500", pill: "bg-purple-500/15 text-purple-400" },
};

const TYPE_ICONS: Record<string, TypeStyle> = {
    image: { icon: ImageIcon, className: "text-purple-400" },
    audio: { icon: AudioLines, className: "text-emerald-400" },
    text: { icon: FileText, className: "text-amber-400" },
};

const DEFAULT_STATUS = "all";
const DEFAULT_SORT = "updatedAt";

export default function TaskList() {
    const dispatch = useAppDispatch();

    const tasks = useAppSelector(selectVisibleTasks);
    const total = useAppSelector(selectTotalTasks);

    const loading = useAppSelector((state) => state.tasks.loading);
    const error = useAppSelector((state) => state.tasks.error);

    // Pull current filter values from the store so the UI (dropdowns,
    // Clear Filters) always reflects real state rather than local state.
    const search = useAppSelector((state) => state.tasks.search ?? "");
    const statusFilter = useAppSelector((state) => state.tasks.statusFilter ?? DEFAULT_STATUS);
    const sortBy = useAppSelector((state) => state.tasks.sortBy ?? DEFAULT_SORT);
    const page = useAppSelector((state) => state.tasks.page ?? 1);

    useEffect(() => {
        // Load initial tasks
        dispatch(loadTasks());

        // Connect WebSocket
        const disconnect = connectWebSocket((task) => {
            dispatch(updateTask(task));
        });

        return disconnect;
    }, [dispatch]);

    const handleClearFilters = () => {
        dispatch(setSearch(""));
        dispatch(setStatusFilter(DEFAULT_STATUS));
        dispatch(setSortBy(DEFAULT_SORT));
        dispatch(setPage(1));
    };

    return (
        <div className="min-h-screen bg-[#0b0e14] text-slate-200 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                            <ClipboardList className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white leading-tight">
                                Annotation Console
                            </h1>
                            <p className="text-slate-400 text-sm">
                                Manage and review annotation tasks efficiently
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 border border-slate-700 rounded-lg px-3 py-1.5 bg-[#111521]">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-sm text-slate-200">Online</span>
                    </div>
                </div>

                {/* Search */}
                <div className="border border-slate-700 rounded-xl bg-[#111521] p-4 mb-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            value={search}
                            placeholder="Search tasks by title, ID, type or status..."
                            className="w-full bg-[#0b0e14] border border-slate-700 rounded-lg py-2.5 pl-10 pr-16 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            onChange={(e) => dispatch(setSearch(e.target.value))}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                            <kbd className="text-[10px] px-1.5 py-0.5 rounded border border-slate-700 bg-[#0b0e14] text-slate-500">
                                Ctrl
                            </kbd>
                            <kbd className="text-[10px] px-1.5 py-0.5 rounded border border-slate-700 bg-[#0b0e14] text-slate-500">
                                /
                            </kbd>
                        </span>
                    </div>
                </div>

                {/* Filters row */}
                <div className="flex items-end gap-4 mb-4">
                    <div>
                        <label className="block text-xs text-slate-400 mb-1.5">Status</label>
                        <div className="relative">
                            <span
                                className={`absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${
                                    STATUS_STYLES[statusFilter]?.dot ?? "bg-slate-500"
                                }`}
                            />
                            <select
                                value={statusFilter}
                                className="appearance-none border border-slate-700 bg-[#111521] text-slate-200 text-sm py-2.5 pl-7 pr-8 rounded-lg min-w-40 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                onChange={(e) => dispatch(setStatusFilter(e.target.value))}
                            >
                                <option value="all">All Status</option>
                                <option value="todo">Todo</option>
                                <option value="in_progress">In Progress</option>
                                <option value="done">Done</option>
                                <option value="blocked">Blocked</option>
                                <option value="qa">QA</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-slate-400 mb-1.5">Sort By</label>
                        <div className="relative">
                            <ChevronsUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                            <select
                                value={sortBy}
                                className="appearance-none border border-slate-700 bg-[#111521] text-slate-200 text-sm py-2.5 pl-8 pr-8 rounded-lg min-w-44 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                onChange={(e) => dispatch(setSortBy(e.target.value))}
                            >
                                <option value="updatedAt">Latest Updated</option>
                                <option value="title">Title (A-Z)</option>
                                <option value="annotationCount">Most Annotations</option>
                            </select>
                        </div>
                    </div>

                    <button
                        onClick={handleClearFilters}
                        className="ml-auto flex items-center gap-2 border border-slate-700 bg-[#111521] hover:bg-[#171c2b] transition-colors text-sm text-slate-200 px-4 py-2.5 rounded-lg"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Clear Filters
                    </button>
                </div>

                {/* Table / states */}
                <div className="border border-slate-700 rounded-xl overflow-hidden bg-[#111521]">
                    {loading ? (
                        <div className="p-10 text-center text-slate-400">Loading...</div>
                    ) : error ? (
                        <div className="p-10 text-center text-red-400">{error}</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-[#161b29] text-slate-400 text-xs uppercase tracking-wide">
                                    <th className="text-left font-semibold px-4 py-3">
                                        <span className="inline-flex items-center gap-1">
                                            ID <ChevronsUpDown className="w-3 h-3" />
                                        </span>
                                    </th>
                                    <th className="text-left font-semibold px-4 py-3">
                                        <span className="inline-flex items-center gap-1">
                                            Title <ChevronsUpDown className="w-3 h-3" />
                                        </span>
                                    </th>
                                    <th className="text-left font-semibold px-4 py-3">
                                        <span className="inline-flex items-center gap-1">
                                            Type <ChevronsUpDown className="w-3 h-3" />
                                        </span>
                                    </th>
                                    <th className="text-left font-semibold px-4 py-3">
                                        <span className="inline-flex items-center gap-1">
                                            Status <ChevronsUpDown className="w-3 h-3" />
                                        </span>
                                    </th>
                                    <th className="text-left font-semibold px-4 py-3">
                                        <span className="inline-flex items-center gap-1">
                                            Annotations <ChevronsUpDown className="w-3 h-3" />
                                        </span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {tasks.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                                            No tasks match your filters.
                                        </td>
                                    </tr>
                                ) : (
                                    tasks.map((task) => {
                                        const typeCfg = TYPE_ICONS[task.type] ?? TYPE_ICONS.text;
                                        const TypeIcon = typeCfg.icon;
                                        const statusCfg = STATUS_STYLES[task.status] ?? STATUS_STYLES.todo;

                                        return (
                                            <tr
                                                key={task.id}
                                                className="border-t border-slate-800 hover:bg-[#151a28] transition-colors"
                                            >
                                                <td className="px-4 py-3 text-blue-400 font-medium">
                                                    {task.id}
                                                </td>
                                                <td className="px-4 py-3 text-slate-100">{task.title}</td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center gap-2 text-slate-300 capitalize">
                                                        <TypeIcon className={`w-4 h-4 ${typeCfg.className}`} />
                                                        {task.type}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${statusCfg.pill}`}
                                                    >
                                                        <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
                                                        {statusCfg.label}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-blue-400 font-semibold">
                                                    {task.annotationCount}
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                <div className="flex justify-center gap-2 mt-6">
                    {[1, 2, 3].map((p) => (
                        <button
                            key={p}
                            onClick={() => dispatch(setPage(p))}
                            className={`w-10 h-10 rounded-lg text-sm font-semibold border transition-colors ${
                                page === p
                                    ? "bg-blue-600 border-blue-600 text-white"
                                    : "bg-[#111521] border-slate-700 text-slate-300 hover:bg-[#171c2b]"
                            }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                {/* Footer count */}
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-slate-400">
                    <ClipboardList className="w-4 h-4" />
                    Showing <span className="font-semibold text-slate-200">{tasks.length}</span> of{" "}
                    <span className="font-semibold text-slate-200">{total}</span> tasks
                </div>
            </div>
        </div>
    );
}