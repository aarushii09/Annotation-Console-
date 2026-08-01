import React, { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  updatedAt: number;
};

export function TaskTicker({ apiBase }: { apiBase: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  // (A) Running clock
  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  // (B) Fetch selected task
  useEffect(() => {
    if (!selectedId) return;

    fetch(`${apiBase}/api/tasks/${selectedId}`)
      .then((r) => r.json())
      .then((t: Task) => {
        setTasks((prev) => [...prev, t]);
      });
  }, [selectedId, apiBase]);

  // (C) Newest first
  const sorted = useMemo(() => {
    return [...tasks].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [tasks]);

  return (
    <ul>
      {sorted.map((t) => (
        <li key={t.id} onClick={() => setSelectedId(t.id)}>
          {t.title} (
          updated {Math.floor((Date.now() - t.updatedAt) / 1000)}s ago)
        </li>
      ))}
    </ul>
  );
}