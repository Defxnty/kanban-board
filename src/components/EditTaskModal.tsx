import { useState, useEffect } from 'react';
import { Task } from '@/types/kanban';

// Пропсы модального окна редактирования задачи
interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task: Task | null;
}

export function EditTaskModal({ isOpen, onClose, onSave, task }: EditTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  // Заполнение полей при открытии окна
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setPriority(task.priority);
    }
  }, [task]);

  if (!isOpen || !task) return null;

  // Обработчик сохранения изменений
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSave({
      ...task,
      title: title.trim(),
      description: description.trim(),
      priority
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold text-gray-800 mb-5">Редактировать задачу</h2>
        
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
              onClick={onClose}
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
