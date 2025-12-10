import React from 'react';
import { Task } from '../types';
import { CheckCircle2, Circle, Calendar, Clock, Edit2, Trash2 } from 'lucide-react';
import { Button } from './Button';

interface TaskItemProps {
  task: Task;
  index: number;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onViewDetail: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, index, onToggle, onEdit, onDelete, onViewDetail }) => {
  const isDone = task.status === 'done';
  const deadlineDate = new Date(task.deadline);
  const isOverdue = !isDone && deadlineDate < new Date();
  const finishedDate = task.finishedTime ? new Date(task.finishedTime) : null;

  // Xác định xem mô tả có dài không (ví dụ: > 100 ký tự)
  const isLongDescription = task.description && task.description.length > 100;

  return (
    <div className={`group bg-white dark:bg-gray-800 rounded-xl shadow-sm border p-4 transition-all hover:shadow-md 
      ${isDone 
        ? 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700' 
        : 'border-gray-200 dark:border-gray-700'
      }`}>
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Số thứ tự */}
        <span className="mt-1 text-sm font-semibold text-gray-400 dark:text-gray-500 w-6 text-right flex-shrink-0 select-none">
           {index}.
        </span>

        <button 
          onClick={() => onToggle(task.id)}
          className={`mt-1 flex-shrink-0 transition-colors ${isDone ? 'text-green-500' : 'text-gray-300 hover:text-indigo-500 dark:text-gray-600 dark:hover:text-indigo-400'}`}
        >
          {isDone ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-base font-medium truncate ${isDone ? 'line-through text-gray-500 dark:text-gray-500' : 'text-gray-900 dark:text-gray-100'}`}>
            {task.text}
          </p>

          {task.description && (
             <div className="mt-1">
                <p className={`text-sm ${isDone ? 'text-gray-400' : 'text-gray-600 dark:text-gray-300'} line-clamp-2 whitespace-pre-line`}>
                    {task.description}
                </p>
                {isLongDescription && (
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onViewDetail(task);
                        }}
                        className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline mt-1 focus:outline-none"
                    >
                        Xem thêm
                    </button>
                )}
             </div>
          )}
          
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500 dark:text-gray-400">
            <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 dark:text-red-400 font-medium' : ''}`}>
              <Calendar size={12} />
              <span>Hạn: {deadlineDate.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
            </div>
            
            {isDone && finishedDate && (
              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <Clock size={12} />
                <span>Hoàn thành: {finishedDate.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 transition-opacity">
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
            }} 
            className="!p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
          >
            <Edit2 size={16} />
          </Button>
          <Button 
            variant="danger" 
            size="sm" 
            onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
            }} 
            className="!p-2 bg-red-50 hover:bg-red-100 !text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-900/50 dark:!text-red-400 dark:hover:bg-red-900/40"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};
