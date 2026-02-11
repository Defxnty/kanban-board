import { useState, useEffect } from 'react';

// Пропсы модального окна добавления/редактирования столбца
interface AddColumnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, color: string) => void;
  editMode?: { id: string; title: string; color: string } | null;
}

// Доступные цвета для заголовка столбца
const colors = [
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
  '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4',
  '#0ea5e9', '#3b82f6', '#6366f1', '#64748b', '#1f2937'
];

export function AddColumnModal({ isOpen, onClose, onAdd, editMode }: AddColumnModalProps) {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('#6366f1');

  // Заполнение полей при редактировании существующего столбца
  useEffect(() => {
    if (editMode) {
      setTitle(editMode.title);
      setColor(editMode.color);
    } else {
      setTitle('');
      setColor('#6366f1');
    }
  }, [editMode, isOpen]);

  if (!isOpen) return null;

  // Обработчик отправки формы
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd(title.trim(), color);
    setTitle('');
    setColor('#6366f1');
    onClose();
  };

  // Обработчик закрытия окна
  const handleClose = () => {
    setTitle('');
    setColor('#6366f1');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          {editMode ? 'Редактировать столбец' : 'Новый столбец'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          {/* Название столбца */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название столбца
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
          
          {/* Предпросмотр заголовка */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Предпросмотр
            </label>
            <div 
              className="rounded-xl p-3 text-white font-semibold text-center transition-colors"
              style={{ backgroundColor: color }}
            >
              {title || 'Название столбца'}
            </div>
          </div>
          
          {/* Выбор цвета заголовка */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Цвет заголовка
            </label>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`color-option ${color === c ? 'selected' : ''}`}
                  style={{ backgroundColor: c }}
                />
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
