import React, { useState, useRef, useEffect } from "react";
import TaskCard from "../TaskCard/TaskCard";
import AddTaskForm from "../AddTaskForm/AddTaskForm";
import styles from './Column.module.css';
import { Task, ColumnProps, ColumnId } from "../../../types/types";
import { useKanban } from '../../../context/KanbanContext';

const Column: React.FC<ColumnProps> = ({ id, title, tasks, onAddTask, onMoveTask }) => {
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const taskID = e.dataTransfer.getData('text');
    if (taskID) {
      onMoveTask(parseInt(taskID, 10), id);
    }
  };

  const handleAddTask = (title: string) => {
    onAddTask(title);
  };

  const [showSourceList, setShowSourceList] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { tasks: allTasks } = useKanban();
  const isTasksEmpty = tasks.length === 0;

  const predecessorMap: Record<ColumnId, ColumnId | null> = {
    backlog: null,
    'ready': 'backlog',
    'in-progress': 'ready',
    finished: 'in-progress'
  };

  const sourceColumn = predecessorMap[id];
  const sourceTasks = sourceColumn ? allTasks.filter(t => t.columnId === sourceColumn) : [];

  // Обработчик выбора задачи из селекта
  const handleSelectTask = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = Number(event.target.value);

    if (selectedId) {
      // Перемещаем задачу
      onMoveTask(selectedId, id);
      // Закрываем дропдаун
      setShowSourceList(false);
    }
  };

  // Обработчик кликов вне дропдауна
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        showSourceList
      ) {
        setShowSourceList(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSourceList]);

  return (
    <div className={styles.columnWrapper}>
          <div
      className={styles.column}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <h3 className={styles.title}>{title}</h3>

      <div className={styles.tasks}>
        {tasks.length === 0 ? (
          <div className={styles.emptyColumn}>
            This column is empty
          </div>
        ) : (
          tasks.map((task: Task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
            />
          ))
        )}
      </div>

      {sourceColumn ? (
        <div className={styles.dropdownContainer}>
          {/* Кнопка отображается только когда дропдаун закрыт */}
          {!showSourceList && (
            <button
              type="button"
              onClick={() => setShowSourceList(true)}
              className={`${styles.addButton} ${sourceTasks.length === 0 ? styles.disabled : ''}`}
              disabled={sourceTasks.length === 0}
              title={sourceTasks.length === 0 ? 'Предшествующая колонка пуста' : `Показать задачи из ${sourceColumn}`}
            >
              + Add card
            </button>
          )}

          {/* Дропдаун отображается только когда открыт */}
          {showSourceList && (
            <div className={styles.dropdownMenu} ref={dropdownRef}>
              {sourceTasks.length === 0 ? (
                <div className={styles.emptyBacklog}>Нет задач в предыдущей колонке</div>
              ) : (
                <select
                  className={styles.select}
                  onChange={handleSelectTask}
                >
                  <option value=""></option>
                  {sourceTasks.map((task: Task) => (
                    <option key={task.id} value={task.id}>
              {task.title}
            </option>
          ))}
        </select>
      )}
    </div>
  )}
</div>
) : (
<AddTaskForm
  onAddTask={handleAddTask}
  isTasksEmpty={isTasksEmpty}
/>
)}
</div>
    </div>

);
};

export default Column;