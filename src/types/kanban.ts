// Интерфейс задачи
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

// Интерфейс столбца
export interface Column {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
}

// Доступные цвета для заголовков столбцов
export const COLUMN_COLORS = [
  '#6366f1', // Индиго
  '#8b5cf6', // Фиолетовый
  '#a855f7', // Пурпурный
  '#d946ef', // Фуксия
  '#ec4899', // Розовый
  '#f43f5e', // Алый
  '#ef4444', // Красный
  '#f97316', // Оранжевый
  '#f59e0b', // Янтарный
  '#eab308', // Жёлтый
  '#84cc16', // Лаймовый
  '#22c55e', // Зелёный
  '#10b981', // Изумрудный
  '#14b8a6', // Бирюзовый
  '#06b6d4', // Голубой
  '#0ea5e9', // Небесный
  '#3b82f6', // Синий
  '#6366f1', // Индиго
  '#64748b', // Серо-синий
  '#78716c', // Каменный
];
