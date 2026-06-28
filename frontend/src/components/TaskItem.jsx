import React from "react";

const STATUS_LABEL = {
  pending: "Pending",
  "in-progress": "In progress",
  completed: "Completed",
};

const PRIORITY_LABEL = { low: "Low", medium: "Medium", high: "High" };

function formatDueDate(dueDate) {
  if (!dueDate) return null;
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function isOverdue(dueDate, status) {
  if (!dueDate || status === "completed") return false;
  const d = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
}

export default function TaskItem({ task, entryNumber, onEdit, onDelete, onCycleStatus }) {
  const due = formatDueDate(task.dueDate);
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <li className={`task-row status-rail--${task.status}`}>
      <button
        type="button"
        className={`status-stamp status-stamp--${task.status}`}
        onClick={() => onCycleStatus(task)}
        title="Click to advance status"
        aria-label={`Status: ${STATUS_LABEL[task.status]}. Click to change.`}
      >
        {task.status === "completed" ? "✓" : ""}
      </button>

      <div className="task-row__body">
        <div className="task-row__top">
          <span className="entry-number">No. {String(entryNumber).padStart(3, "0")}</span>
          <h3 className="task-row__title">{task.title}</h3>
          <span className={`badge badge--priority-${task.priority}`}>
            {PRIORITY_LABEL[task.priority]}
          </span>
        </div>

        {task.description && <p className="task-row__desc">{task.description}</p>}

        <div className="task-row__meta">
          <span className={`badge badge--status-${task.status}`}>
            {STATUS_LABEL[task.status]}
          </span>
          {due && (
            <span className={`due-date ${overdue ? "due-date--overdue" : ""}`}>
              {overdue ? "Overdue · " : "Due "}
              {due}
            </span>
          )}
        </div>
      </div>

      <div className="task-row__actions">
        <button type="button" className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task">
          Edit
        </button>
        <button
          type="button"
          className="icon-btn icon-btn--danger"
          onClick={() => onDelete(task)}
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
