import React from "react";

export default function FilterBar({ filters, onChange, counts }) {
  const handle = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <div className="filter-bar">
      <div className="filter-bar__group">
        <label htmlFor="filter-status">Status</label>
        <select id="filter-status" value={filters.status} onChange={handle("status")}>
          <option value="">All ({counts.total})</option>
          <option value="pending">Pending ({counts.pending})</option>
          <option value="in-progress">In progress ({counts.inProgress})</option>
          <option value="completed">Completed ({counts.completed})</option>
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="filter-priority">Priority</label>
        <select id="filter-priority" value={filters.priority} onChange={handle("priority")}>
          <option value="">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="filter-sort">Sort by</label>
        <select id="filter-sort" value={filters.sortBy} onChange={handle("sortBy")}>
          <option value="createdAt">Date added</option>
          <option value="dueDate">Due date</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="filter-order">Order</label>
        <select id="filter-order" value={filters.order} onChange={handle("order")}>
          <option value="desc">Newest / Z-A first</option>
          <option value="asc">Oldest / A-Z first</option>
        </select>
      </div>
    </div>
  );
}
