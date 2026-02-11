import { useState } from 'react';
import { Column as ColumnType, Task } from '@/types/kanban';
import { TaskCard } from './TaskCard';

// Пропсы компонента столбца
interface ColumnProps {
  column: ColumnType;
  onAddTask: (columnId: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onEditColumn: (columnId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string, columnId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onTaskContextMenu: (e: React.MouseEvent, task: Task, columnId: string) => void;
  canDelete: boolean;
}

export function Column({ 
  column, 
  onAddTask, 
  onDeleteColumn,
  onEditColumn,
  onDragStart, 
  onDragOver, 
  onDrop,
  onTaskContextMenu,
  canDelete
}: ColumnProps) {
  // Состояние: находится ли перетаскиваемый элемент над столбцом
  const [isDragOver, setIsDragOver] = useState(false);

  // Обработчик перетаскивания над столбцом
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
    onDragOver(e);
  };

  // Обработчик выхода перетаскиваемого элемента из столбца
  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  // Обработчик сброса задачи в столбец
  const handleDrop = (e: React.DragEvent) => {
    setIsDragOver(false);
    onDrop(e, column.id);
  };

  // Обработчик контекстного меню на задаче
  const handleContextMenu = (e: React.MouseEvent, task: Task) => {
    onTaskContextMenu(e, task, column.id);
  };

  return (
    <div className="column flex flex-col w-72 sm:w-80 lg:w-[320px] flex-shrink-0">
      {/* Заголовок столбца */}
      <div 
        className="column-header flex items-center justify-between group"
        style={{ background: column.color }}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <h3 className="font-bold text-white text-base truncate">{column.title}</h3>
          <span className="bg-white/30 text-white text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0">
            {column.tasks.length}
          </span>
        </div>
        
        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Кнопка редактирования столбца */}
          <button
            onClick={() => onEditColumn(column.id)}
            className="delete-btn text-white/70 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-all"
            title="Редактировать столбец"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          
          {/* Кнопка удаления столбца */}
          {canDelete && (
            <button
              onClick={() => onDeleteColumn(column.id)}
              className="delete-btn text-white/70 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-all"
              title="Удалить столбец"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Контейнер задач */}
      <div
        className={`drop-zone tasks-container flex-1 p-3 overflow-y-auto max-h-[calc(100vh-200px)] sm:max-h-[calc(100vh-220px)] ${
          isDragOver ? 'drag-over' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {column.tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-24 text-gray-400">
            <svg className="w-8 h-8 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-xs text-center">Перетащите задачу сюда</p>
          </div>
        ) : (
          column.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={column.id}
              onDragStart={onDragStart}
              onContextMenu={handleContextMenu}
            />
          ))
        )}
      </div>

      {/* Кнопка добавления задачи */}
      <div className="p-3 pt-0">
        <button
          onClick={() => onAddTask(column.id)}
          className="add-task-column-btn w-full py-2.5 px-4 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Добавить задачу</span>
        </button>
      </div>
    </div>
  );
}
