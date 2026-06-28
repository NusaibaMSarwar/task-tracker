import React, { useEffect, useMemo, useState, useCallback } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import { ToastProvider, useToast } from "./context/ToastContext.jsx";
import * as api from "./api/taskApi.js";

const STATUS_CYCLE = ["pending", "in-progress", "completed"];

function AppInner() {
  const { notify } = useToast();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    sortBy: "createdAt",
    order: "desc",
  });

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const data = await api.fetchTasks(params);
      setTasks(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const counts = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      inProgress: tasks.filter((t) => t.status === "in-progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    };
  }, [tasks]);

  const handleCreateOrUpdate = async (payload) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        const updated = await api.updateTask(editingTask._id, payload);
        setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
        notify("Task updated.", "success");
        setEditingTask(null);
      } else {
        const created = await api.createTask(payload);
        setTasks((prev) => [created, ...prev]);
        notify("Task added.", "success");
      }
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await api.deleteTask(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
      notify("Task deleted.", "success");
      if (editingTask?._id === task._id) setEditingTask(null);
    } catch (err) {
      notify(err.message, "error");
    }
  };

  const handleCycleStatus = async (task) => {
    const currentIndex = STATUS_CYCLE.indexOf(task.status);
    const nextStatus = STATUS_CYCLE[(currentIndex + 1) % STATUS_CYCLE.length];

    try {
      const updated = await api.updateTask(task._id, { ...task, status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      notify(err.message, "error");
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="app-header__eyebrow">Task Tracker</p>
        <h1 className="app-header__title">The Ledger</h1>
        <p className="app-header__subtitle">
          Log what needs doing, mark it through, keep the record straight.
        </p>
      </header>

      <main className="app-main">
        <section className="panel">
          <h2 className="panel__title">{editingTask ? "Edit entry" : "New entry"}</h2>
          <TaskForm
            key={editingTask?._id || "new"}
            initialTask={editingTask}
            submitting={submitting}
            onSubmit={handleCreateOrUpdate}
            onCancel={editingTask ? () => setEditingTask(null) : undefined}
          />
        </section>

        <section className="panel panel--list">
          <div className="panel__header-row">
            <h2 className="panel__title">Entries</h2>
            <FilterBar filters={filters} onChange={setFilters} counts={counts} />
          </div>

          {loading && <p className="status-line">Loading entries…</p>}
          {loadError && (
            <p className="status-line status-line--error">
              Couldn't reach the server: {loadError}
            </p>
          )}
          {!loading && !loadError && (
            <TaskList
              tasks={tasks}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onCycleStatus={handleCycleStatus}
            />
          )}
        </section>
      </main>

      <footer className="app-footer">Built with the MERN stack.</footer>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}
