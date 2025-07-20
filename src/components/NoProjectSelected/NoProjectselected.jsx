import './NoProjectSelected.css';
import noProject from '../../assets/no_projects.png';

export default function NoProjectSelected({ onStartAddProject }) {
  return (
    <div className="no-project-container">
      <img src={noProject} alt="An empty task list" className="no-project-image" />
      <h2 className="no-project-title">No Project Selected</h2>
      <p className="no-project-text">Select a project or create a new one</p>
      <p className="no-project-button-wrapper">
        <button className="no-project-button" onClick={onStartAddProject}>
          Create a new project
        </button>
      </p>
    </div>
  );
}
