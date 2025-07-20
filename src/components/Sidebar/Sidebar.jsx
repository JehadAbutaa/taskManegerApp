import './Sidebar.css'
import React from 'react';
export default function Sidebar({ projects, onEdit, onSelect, onDelete, onStartAddProject, counterCount, completedTasks }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Tasks</h2>

      <div style={{ padding: '1rem 2rem', backgroundColor: '#e0e7ff', color: '#1e40af', fontWeight: '600' }}>
        Total tasks: {counterCount} Completed: {completedTasks}
      </div>      <div className="add-button-container">

      <button className="add-button" onClick={onStartAddProject}>
          + Add Project
        </button>
      </div>

      <ul className="project-list">
        {projects.length === 0 && <li>No tasks yet</li>}

        {projects.map((project) => (
          <React.Fragment key={project.id}>
            <li>
              <h2 style={{ display: 'block', textAlign: 'center' }}>
                {project.title}
              </h2>
            </li>
            <li className="project-item">
              <br />
              <div>
                <button onClick={() => onSelect(project.id)}>View</button>
                <button onClick={() => onEdit(project.id)}>Edit</button>
                <button
                  onClick={() => onDelete(project.id)}
                  style={{ backgroundColor: '#dc2626', color: 'white' }}
                >
                  Delete
                </button>
              </div>
            </li>
          </React.Fragment>
        ))}

      </ul>
    </aside>
  );
}

