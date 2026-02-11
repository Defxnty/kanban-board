// Пропсы модального окна подтверждения
interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message }: ConfirmModalProps) {
  if (!isOpen) return null;

  // Обработчик подтверждения действия
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {/* Иконка предупреждения и заголовок */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        </div>
        
        {/* Текст предупреждения */}
        <p className="text-gray-600 mb-6 pl-15">{message}</p>
        
        {/* Кнопки Отмена / Удалить */}
        <div className="btn-container">
          <button
            type="button"
            onClick={onClose}
            className="btn-cancel"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="btn-delete"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}
