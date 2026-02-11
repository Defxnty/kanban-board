import { useState } from 'react';
import { Task } from '@/types/kanban';

// Пропсы модального окна добавления задачи
interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  columnTitle: string;
}

export function AddTaskModal({ isOpen, onClose, onAdd, columnTitle }: AddTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  if (!isOpen) return null;

  // Обработчик отправки формы
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd({ title: title.trim(), description: description.trim(), priority });
    setTitle('');
    setDescription('');
    setPriority('medium');
    onClose();
  };

  // Обработчик закрытия окна
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold text-gray-800 mb-1">Новая задача</h2>
        <p className="text-gray-500 text-sm mb-5">Добавить в колонку "{columnTitle}"</p>
        
        <form onSubmit={handleSubmit}>
          {/* Название задачи */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название задачи
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field w-full px-4 py-3"
              placeholder="Введите название..."
              autoFocus
            />
          </div>
          
          {/* Описание задачи */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Описание
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input-field w-full px-4 py-3 resize-none"
              rows={3}
              placeholder="Добавьте описание..."
            />
          </div>
          
          {/* Выбор приоритета */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Приоритет
            </label>
            <div className="flex gap-3">
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-medium transition-all ${
                    priority === p
                      ? p === 'low'
                        ? 'bg-green-500 text-white shadow-lg shadow-green-200'
                        : p === 'medium'
                        ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-200'
                        : 'bg-red-500 text-white shadow-lg shadow-red-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {p === 'low' ? 'Низкий' : p === 'medium' ? 'Средний' : 'Высокий'}
                </button>
              ))}
            </div>
          </div>
          
          {/* Кнопки Отмена / Готово */}
          <div className="btn-container">
            <button
              type="button"
              onClick={handleClose}
              className="btn-cancel"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="btn-submit"
            >
              Готово
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
