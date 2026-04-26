import React, { createContext, useContext } from 'react';
import { ColumnsState, TasksState, ColumnId } from '../types/types';

export interface KanbanContextType {
  columns: ColumnsState;
  tasks: TasksState;
  setTasks: React.Dispatch<React.SetStateAction<TasksState>>;
  addTask: (columnId: ColumnId, title: string) => void;
  moveTask: (taskId: number, toColumnId: ColumnId) => void;
  updateTask: (updated: Partial<import('../types/types').Task> & { id: number }) => void;
  deleteTask: (taskId: number) => void;
}

const KanbanContext = createContext<KanbanContextType | undefined>(undefined);

export const useKanban = (): KanbanContextType => {
  const context = useContext(KanbanContext);
  if (!context) throw new Error('useKanban must be used within KanbanProvider');
  return context;
};

export const KanbanProvider: React.FC<{ value: KanbanContextType; children: React.ReactNode }> = ({ value, children }) => {
  return <KanbanContext.Provider value={value}>{children}</KanbanContext.Provider>;
};

export default KanbanContext;
