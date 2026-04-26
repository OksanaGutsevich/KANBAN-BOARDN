import React from 'react';
import styles from './TaskFooter.module.css';

interface TaskFooterProps {
  activeTasksCount: number;
  completedTasksCount: number;
  createdBy?: string | { name: string };
  createdAt?: string | Date;
  updatedAt?: string | Date;
  updatedBy?: string | { name: string };
}

export const TaskFooter: React.FC<TaskFooterProps> = ({
  activeTasksCount,
  completedTasksCount,
  createdBy,
  createdAt,
  updatedAt,
  updatedBy
}) => {
  const formatCreatedBy = () => {
    if (!createdBy) return '<NAME>,';
    return typeof createdBy === 'string' ? createdBy : createdBy.name;
  };

  const formatUpdatedBy = () => {
    if (!updatedBy) return 'Не обновлялась';
    return typeof updatedBy === 'string' ? updatedBy : updatedBy.name;
  };

   // Функция для форматирования только даты
  const formatDate = (date: string | Date | undefined): string => {
    if (!date) return '<YEAR>';
    return new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <footer className={styles.footer}>
      {/* Статистика по задачам — слева */}
      <div className={styles.footerStats}>
        <div>
          <span>Active tasks:</span>
          <strong>{activeTasksCount}</strong>
        </div>
        <div>
          <span>Finished tasks:</span>
          <strong>{completedTasksCount}</strong>
        </div>
      </div>

      {/* Информация о создании и обновлении — справа */}
      <div className={styles.footerData}>
        <div className={styles.dataItem}>
          <strong>Kanban board by</strong> {formatCreatedBy()}
        </div>
        <div className={styles.dataItem}>
           {formatDate(createdAt)}
        </div>
        {updatedAt && (
          <div className={styles.dataItem}>
            <strong>Обновлена:</strong> {formatDate(updatedAt)}
          </div>
        )}
        {updatedBy && (
          <div className={styles.dataItem}>
            <strong>Кем обновлена:</strong> {formatUpdatedBy()}
          </div>
        )}
      </div>
    </footer>
  );
};

export default TaskFooter;