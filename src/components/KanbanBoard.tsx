import { useState, useEffect, useCallback } from 'react';
import { Column as ColumnType, Task } from '@/types/kanban';
import { Column } from './Column';
import { AddTaskModal } from './AddTaskModal';
import { AddColumnModal } from './AddColumnModal';
import { EditTaskModal } from './EditTaskModal';
import { ConfirmModal } from './ConfirmModal';

// Интерфейс состояния контекстного меню
interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  task: Task | null;
  columnId: string | null;
}

// Начальные столбцы доски
const initialColumns: ColumnType[] = [
  {
    id: 'tasks',
    title: 'Задачи',
    color: '#6366f1',
    tasks: []
  },
  {
    id: 'review',
    title: 'На рассмотрении',
    color: '#f59e0b',
    tasks: []
  },
  {
    id: 'inProgress',
    title: 'В работе',
    color: '#3b82f6',
    tasks: []
  },
  {
    id: 'done',
    title: 'Сделано',
    color: '#10b981',
    tasks: []
  }
];

export function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isEditTaskModalOpen, setIsEditTaskModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [columnToDelete, setColumnToDelete] = useState<ColumnType | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [editingColumn, setEditingColumn] = useState<{ id: string; title: string; color: string } | null>(null);
  const [editingTask, setEditingTask] = useState<{ task: Task; columnId: string } | null>(null);
  const [draggedTask, setDraggedTask] = useState<{ taskId: string; sourceColumnId: string } | null>(null);
  
  // Состояние контекстного меню
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    task: null,
    columnId: null
  });

  // Закрытие контекстного меню
  const closeContextMenu = useCallback(() => {
    setContextMenu(prev => ({ ...prev, visible: false }));
  }, []);

  // Закрытие контекстного меню при любом взаимодействии
  useEffect(() => {
    if (contextMenu.visible) {
      // Используем таймаут, чтобы клик по пунктам меню успел сработать
      const handleClickOutside = (e: Event) => {
        const target = e.target as HTMLElement;
        if (!target.closest('.context-menu')) {
          closeContextMenu();
        }
      };

      const handleScroll = () => closeContextMenu();
      const handleKeyDown = () => closeContextMenu();
      
      // Задержка добавления обработчика клика, чтобы не закрыть сразу
      const timeout = setTimeout(() => {
        document.addEventListener('click', handleClickOutside);
      }, 0);
      
      document.addEventListener('scroll', handleScroll, true);
      document.addEventListener('wheel', handleScroll);
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('dragstart', closeContextMenu);
      window.addEventListener('resize', closeContextMenu);
      
      return () => {
        clearTimeout(timeout);
        document.removeEventListener('click', handleClickOutside);
        document.removeEventListener('scroll', handleScroll, true);
        document.removeEventListener('wheel', handleScroll);
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('touchstart', handleClickOutside);
        document.removeEventListener('dragstart', closeContextMenu);
        window.removeEventListener('resize', closeContextMenu);
      };
    }
  }, [contextMenu.visible, closeContextMenu]);

  // Обработчик контекстного меню на задаче
  const handleTaskContextMenu = (e: React.MouseEvent, task: Task, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      task,
      columnId
    });
  };

  // Редактирование задачи из контекстного меню
  const handleContextMenuEdit = () => {
    if (contextMenu.task && contextMenu.columnId) {
      setEditingTask({ task: contextMenu.task, columnId: contextMenu.columnId });
      setIsEditTaskModalOpen(true);
    }
    closeContextMenu();
  };

  // Удаление задачи из контекстного меню
  const handleContextMenuDelete = () => {
    if (contextMenu.task && contextMenu.columnId) {
      handleDeleteTask(contextMenu.task.id, contextMenu.columnId);
    }
    closeContextMenu();
  };

  // Обработчики задач

  // Открытие модального окна добавления задачи
  const handleAddTask = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsTaskModalOpen(true);
  };

  // Создание новой задачи
  const handleCreateTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (!activeColumnId) return;

    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date()
    };

    setColumns(columns.map(column => {
      if (column.id === activeColumnId) {
        return {
          ...column,
          tasks: [...column.tasks, newTask]
        };
      }
      return column;
    }));
  };

  // Удаление задачи
  const handleDeleteTask = (taskId: string, columnId: string) => {
    setColumns(columns.map(column => {
      if (column.id === columnId) {
        return {
          ...column,
          tasks: column.tasks.filter(task => task.id !== taskId)
        };
      }
      return column;
    }));
  };

  // Сохранение отредактированной задачи
  const handleSaveTask = (updatedTask: Task) => {
    if (!editingTask) return;
    
    setColumns(columns.map(column => {
      if (column.id === editingTask.columnId) {
        return {
          ...column,
          tasks: column.tasks.map(task => 
            task.id === updatedTask.id ? updatedTask : task
          )
        };
      }
      return column;
    }));
    
    setEditingTask(null);
  };

  // Обработчики столбцов

  // Открытие модального окна добавления столбца
  const handleAddColumn = () => {
    setEditingColumn(null);
    setIsColumnModalOpen(true);
  };

  // Открытие модального окна редактирования столбца
  const handleEditColumn = (columnId: string) => {
    const column = columns.find(col => col.id === columnId);
    if (column) {
      setEditingColumn({ id: column.id, title: column.title, color: column.color });
      setIsColumnModalOpen(true);
    }
  };

  // Создание или обновление столбца
  const handleCreateOrUpdateColumn = (title: string, color: string) => {
    if (editingColumn) {
      // Обновление существующего столбца
      setColumns(columns.map(column => {
        if (column.id === editingColumn.id) {
          return { ...column, title, color };
        }
        return column;
      }));
    } else {
      // Создание нового столбца
      const newColumn: ColumnType = {
        id: Date.now().toString(),
        title,
        color,
        tasks: []
      };
      setColumns([...columns, newColumn]);
    }
    setEditingColumn(null);
  };

  // Удаление столбца (показ модального окна подтверждения)
  const handleDeleteColumn = (columnId: string) => {
    if (columns.length <= 1) return;
    
    const column = columns.find(col => col.id === columnId);
    if (column) {
      setColumnToDelete(column);
      setIsConfirmModalOpen(true);
    }
  };

  // Подтверждение удаления столбца
  const confirmDeleteColumn = () => {
    if (columnToDelete) {
      setColumns(columns.filter(col => col.id !== columnToDelete.id));
      setColumnToDelete(null);
    }
  };

  // Обработчики перетаскивания (Drag & Drop)

  // Начало перетаскивания задачи
  const handleDragStart = (e: React.DragEvent, taskId: string, columnId: string) => {
    setDraggedTask({ taskId, sourceColumnId: columnId });
    e.dataTransfer.effectAllowed = 'move';
    closeContextMenu();
  };

  // Перетаскивание над зоной сброса
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  // Сброс задачи в новый столбец
  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    
    if (!draggedTask) return;
    
    const { taskId, sourceColumnId } = draggedTask;
    
    if (sourceColumnId === targetColumnId) {
      setDraggedTask(null);
      return;
    }

    const sourceColumn = columns.find(col => col.id === sourceColumnId);
    const task = sourceColumn?.tasks.find(t => t.id === taskId);
    
    if (!task) {
      setDraggedTask(null);
      return;
    }

    setColumns(columns.map(column => {
      if (column.id === sourceColumnId) {
        return {
          ...column,
          tasks: column.tasks.filter(t => t.id !== taskId)
        };
      }
      if (column.id === targetColumnId) {
        return {
          ...column,
          tasks: [...column.tasks, task]
        };
      }
      return column;
    }));

    setDraggedTask(null);
  };

  // Находим активный столбец для модального окна
  const activeColumn = columns.find(col => col.id === activeColumnId);
  // Подсчёт общего количества задач
  const totalTasks = columns.reduce((sum, col) => sum + col.tasks.length, 0);

  // Формирование сообщения для подтверждения удаления
  const getDeleteMessage = () => {
    if (!columnToDelete) return '';
    return columnToDelete.tasks.length > 0
      ? `Удалить столбец "${columnToDelete.title}" вместе с ${columnToDelete.tasks.length} задачами?`
      : `Удалить столбец "${columnToDelete.title}"?`;
  };

  return (
    <div className="kanban-board" onClick={closeContextMenu}>
      {/* Шапка */}
      <header className="kanban-header px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 sm:p-2.5 rounded-xl flex-shrink-0">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 truncate">Kanban Board</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <div className="header-stats bg-gray-100 text-gray-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium">
              <span className="text-gray-500 hidden sm:inline">Всего:</span> {totalTasks}
            </div>
          </div>
        </div>
      </header>

      {/* Доска */}
      <main className="p-4 sm:p-6 overflow-x-auto board-container">
        <div className="flex gap-4 sm:gap-5 lg:gap-6 pb-4">
          {columns.map(column => (
            <Column
              key={column.id}
              column={column}
              onAddTask={handleAddTask}
              onDeleteColumn={handleDeleteColumn}
              onEditColumn={handleEditColumn}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onTaskContextMenu={handleTaskContextMenu}
              canDelete={columns.length > 1}
            />
          ))}
          
          {/* Кнопка добавления столбца */}
          <button
            onClick={handleAddColumn}
            className="add-column-btn flex flex-col items-center justify-center w-72 sm:w-80 flex-shrink-0 gap-3 text-gray-400 hover:text-indigo-500"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
            </svg>
            <span className="font-medium text-sm">Добавить столбец</span>
          </button>
        </div>
      </main>

      {/* Глобальное контекстное меню */}
      {contextMenu.visible && (
        <div
          className="context-menu"
          style={{
            position: 'fixed',
            top: contextMenu.y,
            left: contextMenu.x,
            zIndex: 1000
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleContextMenuEdit}
            className="context-menu-item"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Редактировать</span>
          </button>
          <button
            onClick={handleContextMenuDelete}
            className="context-menu-item text-red-500 hover:bg-red-50"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Удалить</span>
          </button>
        </div>
      )}

      {/* Модальные окна */}
      <AddTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setActiveColumnId(null);
        }}
        onAdd={handleCreateTask}
        columnTitle={activeColumn?.title || ''}
      />

      <AddColumnModal
        isOpen={isColumnModalOpen}
        onClose={() => {
          setIsColumnModalOpen(false);
          setEditingColumn(null);
        }}
        onAdd={handleCreateOrUpdateColumn}
        editMode={editingColumn}
      />

      <EditTaskModal
        isOpen={isEditTaskModalOpen}
        onClose={() => {
          setIsEditTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        task={editingTask?.task || null}
      />

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setColumnToDelete(null);
        }}
        onConfirm={confirmDeleteColumn}
        title="Удаление столбца"
        message={getDeleteMessage()}
      />
    </div>
  );
}
