import { useState } from 'react';

export default function AddProject({ onSave }) {
  const [task, setTask] = useState('');
  const [touched, setTouched] = useState(false);

  const isInvalid = touched && !task.trim();

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!task.trim()) return;

    // your save logic here ...
    onSave({ title: task.trim() });
    setTask('');
    setTouched(false);
  }

  return (
   <form onSubmit={handleSubmit}>
<div className="bg-white rounded-xl shadow-md p-4 md:p-6 flex flex-col md:flex-row md:flex-nowrap items-start gap-4">


    <div className="flex-1 w-full flex flex-col">
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onBlur={() => setTouched(true)}
        className={`w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 ${
          isInvalid
            ? 'border-red-500 focus:ring-red-400'
            : 'border-gray-300 focus:ring-purple-500'
        }`}
      />
      {isInvalid && (
        <p className="text-red-500 text-sm mt-1 ml-1">Task title is required.</p>
      )}
    </div>

    <button
      type="submit"
      className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition"
    >
      + Add Task
    </button>
  </div>
</form>

  );
}
