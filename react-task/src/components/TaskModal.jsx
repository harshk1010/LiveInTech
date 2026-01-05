
import { useState } from "react";

export default function TaskModal({ task, onSave, onClose }) {
  const isEdit = Boolean(task?.id);

  const [title, setTitle] = useState(() => task?.title || "");
  const [description, setDescription] = useState(() => task?.description || "");
  const [status, setStatus] = useState(() => task?.status || "Assigned");

  const submit = () => {
    // ❗ Prevent empty task creation
    if (!title.trim()) return;

    onSave({
      id: task?.id || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      status,
      createdAt: task?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* Stop closing when clicking inside modal */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>{isEdit ? "Edit Task" : "New Task"}</h3>

        <label>Title *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          autoFocus
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
        />

        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Assigned</option>
          <option>In Progress</option>
          <option>Need Review</option>
          <option>Completed</option>
        </select>

        <div className="modal-actions">
          <button className="primary" onClick={submit}>
            Save
          </button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
