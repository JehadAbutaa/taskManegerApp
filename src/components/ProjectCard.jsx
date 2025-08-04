import { FaEdit, FaTrash } from 'react-icons/fa';
import {CheckCircleIcon} from '@heroicons/react/24/solid';

export default function ProjectCard({ project, onEdit, onDelete, onSelect }) {
    const completedSubtasks = project.subtasks?.filter(t => t.isDone).length || 0;
    const totalSubtasks = project.subtasks?.length || 0;
    const percentage = totalSubtasks === 0 ? 0 : Math.round((completedSubtasks / totalSubtasks) * 100);
    const isDone = project.status === 'done';

    return (
        <div
            onClick={() => onSelect(project.id)}
            className={`w-full max-w-4xl mx-auto bg-white border ${isDone ? 'border-green-200' : 'border-gray-200'
                } rounded-xl shadow-sm hover:shadow-md transition p-4`}
        >
            <div className="flex justify-center items-center">
  {isDone && (
    <CheckCircleIcon className="w-6 h-6 text-green-600" />
  )}
</div>

                    
            <div className="flex justify-between items-center mb-2">
                
                <h3 className="text-base font-medium text-gray-800  ">{project.title}</h3>

                <span className="relative inline-flex items-center justify-center">
                    <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold z-10 ${isDone ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                            }`}
                    >
                        {isDone ? 'Completed' : 'Pending'}
                    </span>

                   

                </span>


            </div>


            <p className="text-sm text-gray-500 mb-1">
                Created {new Date(project.createdAt).toLocaleDateString()}
            </p>


            <p className="text-sm text-gray-600 mb-3">
                Subtasks: {completedSubtasks}/{totalSubtasks}
            </p>


            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                <div
                    className="bg-purple-500 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>


            <div className="flex justify-end gap-3">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(project.id);
                    }}
                    className="text-blue-500 hover:text-blue-700"
                >
                    <FaEdit size={16} />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(project.id);
                    }}
                    className="text-red-500 hover:text-red-700"
                >
                    <FaTrash size={16} />
                </button>
            </div>
        </div>
    );
}
