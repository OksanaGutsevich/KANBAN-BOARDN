// Тип для колонки канбан‑доски
export interface Column {
  id: ColumnId;
  title: string;
}

// Основной тип для задачи
export interface Task {
  id: number;
  title: string;
  description?: string;
  columnId: ColumnId;
  createdAt: string | Date;
  createdBy: string | User;
  updatedAt?: string | Date;
  updatedBy?: string | User;
}

// Тип для состояния колонок
export type ColumnsState = Column[];

// Тип для состояния задач
export type TasksState = Task[];

// Полный тип состояния канбан‑доски (если нужно объединить)
export interface KanbanState {
  columns: ColumnsState;
  tasks: TasksState;
}

export interface User {
  name: string;
  email?: string;      // опциональное поле
  avatarUrl?: string;  // опциональное поле
}

export type ColumnId = 'backlog' | 'ready' | 'in-progress' | 'finished';

export type FormData = {
  title: string;
  description: string;
};
export interface ColumnProps {
  id: ColumnId;
  title: string;
  tasks: Task[];
  // Указываем, что onAddTask получает заголовок задачи (Column сам передаёт id)
  onAddTask: (title: string) => void;
  onMoveTask: (taskId: number, toColumnId: ColumnId) => void;
}