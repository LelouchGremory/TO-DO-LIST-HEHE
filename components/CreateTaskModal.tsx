import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { Button } from './Button';
import { Input } from './Input';
import { X, Calendar, Type, AlignLeft } from 'lucide-react';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (text: string, description: string, deadline: string, id?: string) => void;
  editingTask?: Task | null;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  editingTask 
}) => {
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');

  // Helper to format Date to YYYY-MM-DDTHH:mm for input
  const toLocalISOString = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const offset = date.getTimezoneOffset() * 60000; // offset in milliseconds
    const localISOTime = (new Date(date.getTime() - offset)).toISOString().slice(0, 16);
    return localISOTime;
  };

  useEffect(() => {
    if (editingTask) {
      setText(editingTask.text);
      setDescription(editingTask.description || '');
      setDeadline(toLocalISOString(editingTask.deadline));
    } else {
      setText('');
      setDescription('');
      setDeadline('');
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text || !deadline) return;
    
    // Convert local input time back to ISO string (UTC)
    const isoDeadline = new Date(deadline).toISOString();
    onSave(text, description, isoDeadline, editingTask?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 dark:bg-gray-900 opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6 border dark:border-gray-700">
          <div className="absolute top-0 right-0 pt-4 pr-4">
            <button
              onClick={onClose}
              className="bg-white dark:bg-gray-800 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="sm:flex sm:items-start">
            <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900 sm:mx-0 sm:h-10 sm:w-10">
              <Type className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />
            </div>
            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                {editingTask ? 'Chỉnh sửa công việc' : 'Tạo công việc mới'}
              </h3>
              <div className="mt-2">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Điền thông tin chi tiết bên dưới để quản lý lịch trình của bạn.
                </p>
                <form id="task-form" onSubmit={handleSubmit} className="space-y-4">
                  <Input 
                    label="Tiêu đề công việc" 
                    placeholder="Ví dụ: Hoàn thành báo cáo dự án"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                  />

                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nội dung chi tiết
                    </label>
                    <div className="relative">
                        <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                            <AlignLeft size={16} className="text-gray-400" />
                        </div>
                        <textarea
                            className="w-full pl-10 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 h-24 resize-none"
                            placeholder="Mô tả chi tiết công việc cần làm..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Hạn chót (Giờ & Ngày)
                    </label>
                    <div className="relative">
                      {/* Icon trang trí, pointer-events-none để click xuyên qua */}
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                        <Calendar size={16} className="text-gray-400" />
                      </div>
                      
                      {/* 
                         CSS Trick quan trọng:
                         [&::-webkit-calendar-picker-indicator] target vào icon lịch native của trình duyệt.
                         Ta position absolute nó về bên trái (left-0), rộng 3rem để phủ lên icon trang trí của mình.
                         Độ trong suốt = 0 để ẩn đi nhưng vẫn bấm vào được.
                      */}
                      <input 
                        type="datetime-local"
                        className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 dark:text-white cursor-pointer
                        [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:left-0 [&::-webkit-calendar-picker-indicator]:top-0 [&::-webkit-calendar-picker-indicator]:w-10 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        required
                        style={{ colorScheme: 'light dark' }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      Mẹo: Nhấn vào biểu tượng lịch hoặc nhập tay.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
            <Button type="submit" form="task-form" className="w-full sm:ml-3 sm:w-auto">
              {editingTask ? 'Lưu thay đổi' : 'Tạo công việc'}
            </Button>
            <Button variant="secondary" onClick={onClose} className="mt-3 w-full sm:mt-0 sm:w-auto">
              Hủy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
