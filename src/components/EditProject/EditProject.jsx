import { useState } from 'react';
import './EditProject.css'
export default function EditProject({ project, onCancel, onSave }) {
  const [title, setTitle] = useState(project.title);
  const [status, setStatus] = useState(project.status);
  const [dueDate, setDueDate] = useState(project.dueDate);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      alert('Title cannot be empty.');
      return;
    }
    if (!['done', 'on-process'].includes(status)) {
      alert('Status must be "done" or "on-process".');
      return;
    }
    if (isNaN(Date.parse(dueDate))) {
      alert('Invalid date format.');
      return;
    }

    onSave({
      ...project,
      title: title.trim(),
      status,
      dueDate
    });
  }

  return (
    <form className="edit-project" onSubmit={handleSubmit}>
      <h2>Edit Project</h2>

      <div className="form-group">
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Status:</label>
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="on-process">On Process</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="form-group">
        <label>Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: '10px' }}>
          Cancel
        </button>
      </div>
    </form>
  );
}
