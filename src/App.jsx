import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import NoProjectSelected from './components/NoProjectSelected/NoProjectSelected.jsx';
import AddProject from './components/AddProject/AddProject.jsx';
import EditProject from './components/EditProject/EditProject.jsx';

function App() {
  const [editingProject, setEditingProject] = useState(null);
  const [projectState, setProjectState] = useState(() => {
    const savedProjects = localStorage.getItem('projects');
    return {
      selectedProjectId: null,
      projects: savedProjects ? JSON.parse(savedProjects) : [],
      isCreating: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projectState.projects));
  }, [projectState.projects]);


  
  function handleStartAddProject() {
    setProjectState(prev => ({
      ...prev,
      selectedProjectId: null,
      isCreating: true,
    }));
    setEditingProject(null);
  }

  function handleSaveProject(projectData) {
    setProjectState(prev => ({
      projects: [...prev.projects, projectData],
      selectedProjectId: projectData.id,
      isCreating: false,
    }));
    setEditingProject(null);
  }

  function handleCancelAddProject() {
    setProjectState(prev => ({
      ...prev,
      isCreating: false,
    }));
  }

  function handleSelectProject(id) {
    setProjectState(prev => ({
      ...prev,
      selectedProjectId: id,
      isCreating: false,
    }));
    setEditingProject(null);
  }

  function handleEditProject(id) {
    const projectToEdit = projectState.projects.find(p => p.id === id);
    if (projectToEdit) {
      setEditingProject(projectToEdit);
      setProjectState(prev => ({
        ...prev,
        isCreating: false,
        selectedProjectId: null,
      }));
    }
  }

  function handleDeleteProject(id) {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }
    setProjectState(prev => ({
      ...prev,
      projects: prev.projects.filter(project => project.id !== id),
      selectedProjectId: prev.selectedProjectId === id ? null : prev.selectedProjectId,
    }));

    if (editingProject && editingProject.id === id) {
      setEditingProject(null);
    }
  }

  function handleSaveEditedProject(updatedProject) {
    setProjectState(prevState => ({
      ...prevState,
      projects: prevState.projects.map(p =>
        p.id === updatedProject.id ? updatedProject : p
      ),
      selectedProjectId: updatedProject.id,
    }));
    setEditingProject(null);
  }

  function handleCancelEdit() {
    setEditingProject(null);
  }

  const selectedProject = projectState.projects.find(
    p => p.id === projectState.selectedProjectId
  );

  const totalTasks = projectState.projects.length;
  const completedTasks = projectState.projects.filter(p => p.status === 'done').length;

  if (editingProject) {
    return (
      <div style={{ display: 'flex', height: '100vh' }}>
        <Sidebar
          projects={projectState.projects}
          onSelect={handleSelectProject}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
          onStartAddProject={handleStartAddProject}
          counterCount={totalTasks}
          completedTasks={completedTasks}
        />
        <main style={{ flex: 1, padding: '2rem' }}>
          <EditProject
            project={editingProject}
            onSave={handleSaveEditedProject}
            onCancel={handleCancelEdit}
          />
        </main>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar
        projects={projectState.projects}
        onSelect={handleSelectProject}
        onEdit={handleEditProject}
        onDelete={handleDeleteProject}
        onStartAddProject={handleStartAddProject}
        counterCount={totalTasks}
        completedTasks={completedTasks}
      />

      <main style={{ flex: 1, padding: '2rem' }}>
        {projectState.isCreating && (
          <AddProject
            onSave={handleSaveProject}
            onCancel={handleCancelAddProject}
          />
        )}

        {!projectState.isCreating && selectedProject && (
          <div>
            <h2>{selectedProject.title}</h2>
            <p><strong>Status:</strong> {selectedProject.status}</p>
            <p><strong>Due:</strong> {selectedProject.dueDate}</p>
          </div>
        )}

        {!projectState.isCreating && !selectedProject && (
          <NoProjectSelected onStartAddProject={handleStartAddProject} />
        )}
      </main>
    </div>
  );
}

export default App;
