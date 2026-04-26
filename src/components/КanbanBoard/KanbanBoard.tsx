import React, { FC } from "react";
import Column from "./Column/Column";
import TaskFooter from "./Footer/TaskFooter";
import styles from './KanbanBoard.module.css';
import { ColumnsState, TasksState, ColumnId } from "../../types/types";

interface KanbanBoardProps {
  columns: ColumnsState;
  tasks: TasksState;
  onAddTask: (columnId: ColumnId, title: string) => void;
  onMoveTask: (taskId: number, toColumnId: ColumnId) => void;
}

const KanbanBoard: FC<KanbanBoardProps> = ({
  columns,
  tasks,
  onAddTask,
  onMoveTask
}) => {
  // Подсчёт активных и завершённых задач
  const completedTasksCount = tasks.filter(task => task.columnId === 'finished').length;
  const activeTasksCount = tasks.filter(task => task.columnId === 'backlog').length;


  // Вариант А: передаём undefined для полей задачи
  return (
    <div className={styles.kanbanBoard}>
      {columns.map(column => (
        <Column
          key={column.id}
          id={column.id}
          title={column.title}
          tasks={tasks.filter(task => task.columnId === column.id)}
          onAddTask={(title) => onAddTask(column.id, title)}
          onMoveTask={onMoveTask}
        />
      ))}
      <TaskFooter
        activeTasksCount={activeTasksCount}
        completedTasksCount={completedTasksCount}
        createdBy={undefined}
        createdAt={undefined}
        updatedAt={undefined}
        updatedBy={undefined}
      />
    </div>
  );
};

export default KanbanBoard;