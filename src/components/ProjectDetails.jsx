import { useState } from 'react';
import { TrashIcon } from '@heroicons/react/24/solid';
import ConfirmModal from './ConfirmModal.jsx'
export default function ProjectDetails({ project, onSave, onBack }) {
  const [task, setTask] = useState({
    title: project.title || '',
    description: project.description || '',
    dueDate: project.dueDate || '',
    subtasks: project.subtasks || [],
  });

  const [newSubtask, setNewSubtask] = useState('');
  // const [titleError, setTitleError] = useState('');

  const completedCount = task.subtasks.filter(t => t.isDone).length;
  const progress = task.subtasks.length === 0 ? 0 : Math.round((completedCount / task.subtasks.length) * 100);
  const isDone = task.subtasks.length > 0 && completedCount === task.subtasks.length;

  function updateTaskField(field, value) {
    setTask(prev => ({ ...prev, [field]: value }));
  }

  function handleSubtaskToggle(index) {
    const updated = [...task.subtasks];
    updated[index].isDone = !updated[index].isDone;
    setTask(prev => ({ ...prev, subtasks: updated }));
  }

  function handleAddSubtask() {
    if (newSubtask.trim() === '') return;
    setTask(prev => ({
      ...prev,
      subtasks: [...prev.subtasks, { title: newSubtask.trim(), isDone: false }]
    }));
    setNewSubtask('');
  }

  function handleDeleteSubtask(index) {
    setTask(prev => ({
      ...prev,
      subtasks: prev.subtasks.filter((_, i) => i !== index)
    }));
  }

  function handleSave() {
    // if (!task.title.trim()) {
    // setTitleError('Title is required.');
    // return;
    // }
    // setTitleError('');
    // <ConfirmModal
    //         isOpen={true}
    //         title="Title cant be empty "
    //         message="Okay?"
    //         onConfirm={confirmDelete}
    //         onCancel={() => setShowDeleteModal(false)}
    //       />


    const updatedProject = {
      ...project,
      ...task,
      status: isDone ? 'done' : 'pending',
    };
    onSave(updatedProject);
  }

  function handleSetDueTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    updateTaskField('dueDate', tomorrow.toISOString().split('T')[0]);
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Task Details</h2>
        <p className="text-sm text-gray-500 mb-6">Edit and manage your task</p>

        <div className="mb-4">

          {/* {titleError && <p className="text-sm text-red-500 mt-1">{titleError}</p>} */}

          <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
          <input
            type="text"
            value={task.title}
            onChange={e => updateTaskField('title', e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:border-purple-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={3}
            value={task.description}
            onChange={e => updateTaskField('description', e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:border-purple-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date & Time</label>
          <input
            type="date"
            value={task.dueDate}
            onChange={e => updateTaskField('dueDate', e.target.value)}
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:border-purple-500"
          />
          <div className="mt-2 flex gap-4 text-sm">
            <button onClick={handleSetDueTomorrow} className="text-purple-600 hover:underline">Set Due Tomorrow</button>
            <button onClick={() => updateTaskField('dueDate', '')} className="text-red-500 hover:underline">Remove Due Date</button>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-2">
          <input
            type="checkbox"
            checked={isDone}
            disabled={task.subtasks.length > 0 && completedCount !== task.subtasks.length}
            className="cursor-pointer disabled:cursor-not-allowed"
          />
          <label className="text-gray-700 font-medium">
            Mark as completed
            {task.subtasks.length > 0 && completedCount !== task.subtasks.length && (
              <span className="ml-2 text-sm text-gray-400">(Complete all subtasks first)</span>
            )}
          </label>
        </div>



        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-2">Subtasks</h4>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add a subtask..."
              className="flex-grow border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:border-purple-500"
              value={newSubtask}
              onChange={e => setNewSubtask(e.target.value)}
            />
            <button
              onClick={handleAddSubtask}
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
            >
              +
            </button>
          </div>

          <ul className="space-y-2">
            {task.subtasks.map((subtask, index) => (
              <li
                key={index}
                className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-md border"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={subtask.isDone}
                    onChange={() => handleSubtaskToggle(index)}
                  />
                  <span className={subtask.isDone ? 'line-through text-gray-400' : ''}>{subtask.title}</span>
                </div>
                <button
                  onClick={() => handleDeleteSubtask(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-1">Subtasks Progress</p>
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
              <div
                className="h-3 bg-purple-600 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-right text-sm text-gray-500 mt-1">{progress}% completed</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={onBack}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="bg-white p-6 rounded-xl shadow space-y-6">
        <div>
          <h4 className="font-semibold text-gray-800 mb-1">Status</h4>
          <p className="text-sm">Created: {new Date(project.createdAt).toLocaleDateString()}</p>
          <span className={`inline-block mt-2 px-3 py-1 text-sm rounded-full font-semibold ${isDone ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {isDone ? 'Completed' : 'Pending'}
          </span>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setTask(prev => ({ ...prev, subtasks: prev.subtasks.map(st => ({ ...st, isDone: false })) }))}
            className="block w-full border border-gray-300 text-sm py-2 rounded-md hover:bg-gray-100"
          >
            Mark as Incomplete
          </button>
          <button
            onClick={handleSetDueTomorrow}
            className="block w-full border border-gray-300 text-sm py-2 rounded-md hover:bg-gray-100"
          >
            Set Due Tomorrow
          </button>
          <button
            onClick={() => updateTaskField('dueDate', '')}
            className="block w-full border border-gray-300 text-sm py-2 rounded-md hover:bg-gray-100"
          >
            Remove Due Date
          </button>
        </div>
      </div>
    </div>
  );
}
