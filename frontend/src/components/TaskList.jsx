import React from "react";
import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onEdit, onDelete, onCycleStatus }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">The ledger is empty.</p>
        <p className="empty-state__hint">Add a task above, or clear your filters to see existing entries.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <TaskItem
          key={task._id}
          task={task}
          entryNumber={index + 1}
          onEdit={onEdit}
          onDelete={onDelete}
          onCycleStatus={onCycleStatus}
        />
      ))}
    </ul>
  );
}
