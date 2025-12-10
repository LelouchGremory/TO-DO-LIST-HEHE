import React from 'react';
import { Task } from '../types';
import { Button } from './Button';
import { X, Calendar, Clock, AlignLeft, CheckCircle2, Circle, Type, Activity } from 'lucide-react';

interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  isOpen,
  onClose,
  task
}) => {
  if (!isOpen || !task) return null;

  const isDone = task.status === 'done';
  const deadlineDate = new Date(task.deadline);
  const finishedDate = task.finishedTime ? new Date(task.finishedTime) : null;

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-900 opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border dark:border-gray-700 animate-in fade-in zoom-in duration-200">
          
          {/* Header */}
          <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-3 border-b dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <AlignLeft size={20} className="text-indigo-600 dark:text-indigo-400" />
              Chi tiết công việc
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body - Vertical List Layout */}
          <div className="px-4 py-2 sm:p-6">
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
                
                {/* Row 1: Tên công việc */}
                <div className="py-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                        <Type size={16} />
                        TÊN CÔNG VIỆC
                    </div>
                    <div className="text-gray-900 dark:text-white text-base font-medium pl-6">
                        {task.text}
                    </div>
                </div>

                {/* Row 2: Trạng thái */}
                <div className="py-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                        <Activity size={16} />
                        TRẠNG THÁI
                    </div>
                    <div className="pl-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${isDone ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                            {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                            {isDone ? 'Đã hoàn thành' : 'Đang thực hiện'}
                        </span>
                    </div>
                </div>

                {/* Row 3: Hạn chót */}
                <div className="py-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                        <Calendar size={16} />
                        HẠN CHÓT
                    </div>
                    <div className="text-gray-900 dark:text-white pl-6 font-mono text-sm">
                        {deadlineDate.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </div>
                </div>

                {/* Row 4: Ngày hoàn thành (Chỉ hiện khi đã xong) */}
                {isDone && finishedDate && (
                    <div className="py-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-500 mb-2">
                            <Clock size={16} />
                            THỜI GIAN HOÀN THÀNH
                        </div>
                        <div className="text-gray-900 dark:text-white pl-6 font-mono text-sm">
                             {finishedDate.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}
                        </div>
                    </div>
                )}

                {/* Row 5: Mô tả chi tiết */}
                <div className="py-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                        <AlignLeft size={16} />
                        MÔ TẢ CHI TIẾT
                    </div>
                    <div className="pl-6">
                        <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                             <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                                {task.description || "Không có mô tả chi tiết."}
                            </p>
                        </div>
                    </div>
                </div>

            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-3 sm:px-6 flex justify-end border-t dark:border-gray-700">
            <Button onClick={onClose} className="w-full sm:w-auto">
              Đóng
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
