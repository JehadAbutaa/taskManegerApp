import { useState, useEffect } from 'react';
import AddProject from './components/AddProject.jsx';
import ProjectDetails from './components/ProjectDetails.jsx';
import Header from './components/Header.jsx';
import InfoBox from './components/InfoBox.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';

import {
  CheckCircleIcon,
  ClockIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/solid';

import './index.css';

function App() {
  const [viewMode, setViewMode] = useState('default'); 
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDeleteId, setProjectToDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [projectState, setProjectState] = useState(() => {
    const savedProjects = localStorage.getItem('projects');
    return {
      selectedProjectId: null,
      projects: savedProjects ? JSON.parse(savedProjects) : [],
    };
  });


  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projectState.projects));
  }, [projectState.projects]);

  // function handleStartAddProject() {
  //   setViewMode('add');
  //   setEditingProject(null);
  // }

  function handleSaveProject(projectData) {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      createdAt: new Date().toISOString(),
      subtasks: [],
      status: 'pending',
    };

    setProjectState(prev => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));

    setViewMode('default');
  }

  function handleEditProject(id) {
    const projectToEdit = projectState.projects.find(p => p.id === id);
    if (projectToEdit) {
      setEditingProject(projectToEdit);
      setViewMode('edit');
    }
  }

  function handleSaveEditedProject(updatedProject) {
    setProjectState(prev => ({
      ...prev,
      projects: prev.projects.map(p =>
        p.id === updatedProject.id ? updatedProject : p
      ),
    }));
    setEditingProject(null);
    setViewMode('default');
  }

  function handleDeleteProject(id) {
    setProjectToDeleteId(id);
    setShowDeleteModal(true);
  }

  function confirmDelete() {
    setProjectState(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== projectToDeleteId),
      selectedProjectId:
        prev.selectedProjectId === projectToDeleteId ? null : prev.selectedProjectId,
    }));

    if (editingProject && editingProject.id === projectToDeleteId) {
      setEditingProject(null);
    }

    setShowDeleteModal(false);
    setProjectToDeleteId(null);
    setViewMode('default');
  }

  const totalProjects = projectState.projects.length;
  const completedProjects = projectState.projects.filter(p => p.status === 'done').length;
  const overallCompletion = totalProjects === 0
    ? 0
    : Math.round((completedProjects / totalProjects) * 100);

  return (
    <>

    

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        {viewMode === 'default' &&(
          <> 
         <Header />
         
        <div className="flex flex-wrap justify-center items-center gap-6">
          <InfoBox
            title="Total Tasks"
            count={totalProjects}
            icon={<ClipboardDocumentListIcon className="w-6 h-6 text-blue-600" />}
            color="bg-blue-100"
          />
          <InfoBox
            title="Completed"
            count={completedProjects}
            icon={<CheckCircleIcon className="w-6 h-6 text-green-600" />}
            color="bg-green-100"
          />
          <InfoBox
            title="Pending"
            count={totalProjects - completedProjects}
            icon={<ClockIcon className="w-6 h-6 text-orange-500" />}
            color="bg-orange-100"
          />
        </div>
          
        {/* View Modes */}
        {/* {viewMode === 'add' && ( */}
          <AddProject
            onSave={handleSaveProject}
            onCancel={() => setViewMode('default')}
          />
        {/* )} */}
         </>)}




        {viewMode === 'edit' && editingProject && (
          <ProjectDetails
            project={editingProject}
            onSave={handleSaveEditedProject}
            onBack={() => setViewMode('default')}
          />
        )}



        {viewMode === 'default' && (
          <>
            
            {/* <div className="flex justify-end">
              <button
                onClick={handleStartAddProject}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
              >
                + Add New Project
              </button>
            </div> */}

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">
                Your Projects
              </h2>

              <div className="flex flex-col gap-4">
                {projectState.projects.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    onEdit={handleEditProject}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        
        <div>
          <h2 className="text-lg font-semibold mb-2">Overall Project Completion</h2>
          <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
            <div
              className="bg-purple-600 h-3 rounded-full transition-[width] duration-500 ease-in-out"
              style={{ width: `${overallCompletion}%` }}
            />
          </div>
          <p className="text-right text-sm text-gray-600 mt-1">
            {overallCompletion}% completed
          </p>
        </div>
      </main>

      
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Project"
        message="Are you sure?"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
}

export default App;
