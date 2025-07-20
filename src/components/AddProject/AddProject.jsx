import { useState } from 'react';
import './AddProject.css';

export default function AddProject({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('on-process');
  const [dueDate, setDueDate] = useState('');

 function handleSubmit(event) {
  event.preventDefault();
  const newProject = {
    id: Date.now(),
    title,
    status,
    dueDate,
  };
  onSave(newProject);
}


  return (
    <form className="add-project-form" onSubmit={handleSubmit}>
      <h2>New Project</h2>
      <div>
        <label>Title:</label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          autoFocus
        />
      </div>

      <div>
        <label>Status:</label>
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="on-process">On Process</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div>
        <label>Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          required
        />
      </div>

      <div className="buttons">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
