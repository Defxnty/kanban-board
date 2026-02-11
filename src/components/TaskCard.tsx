import { Task } from '@/types/kanban';

// Пропсы компонента карточки задачи
interface TaskCardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string, columnId: string) => void;
  columnId: string;
  onContextMenu: (e: React.MouseEvent, task: Task) => void;
}

export function TaskCard({ task, onDragStart, columnId, onContextMenu }: TaskCardProps) {
  // Названия приоритетов на русском
  const priorityLabels = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий'
  };

  // CSS-классы для индикаторов приоритета
  const priorityColors = {
    low: 'priority-low',
    medium: 'priority-medium',
    high: 'priority-high'
  };

  // Обработчик правого клика (контекстное меню)
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onContextMenu(e, task);
  };

  return (
    <div
      className="task-card p-4 mb-3"
      draggable
      onDragStart={(e) => onDragStart(e, task.id, columnId)}
      onContextMenu={handleContextMenu}
    >
      {/* Заголовок задачи */}
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800 text-sm leading-tight flex-1 pr-2">
          {task.title}
        </h4>
      </div>
      
      {/* Описание задачи */}
      {task.description && (
        <p className="text-gray-500 text-xs mb-3 line-clamp-2">
          {task.description}
        </p>
      )}
      
      {/* Приоритет и дата создания */}
      <div className="flex items-center justify-between">
        <span className={`${priorityColors[task.priority]} text-white text-xs px-2 py-1 rounded-full font-medium`}>
          {priorityLabels[task.priority]}
        </span>
        <span className="text-gray-400 text-xs">
          {new Date(task.createdAt).toLocaleDateString('ru-RU')}
        </span>
      </div>
    </div>
  );
}
