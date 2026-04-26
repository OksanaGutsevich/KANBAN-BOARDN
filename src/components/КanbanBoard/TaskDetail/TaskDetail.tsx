import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useKanban } from '../../../context/KanbanContext';
import { Task } from '../../../types/types';
import { CloseButton } from './CloseButton';
import TaskFooter from '../Footer/TaskFooter';
import styles from './TaskDetail.module.css';

const TaskDetail: React.FC = () => {
  const params = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const taskId = params.taskId ? parseInt(params.taskId, 10) : NaN;

  const { tasks, updateTask, deleteTask } = useKanban();
  const task: Task | undefined = tasks.find(t => t.id === taskId);

  // Подсчёт активных и завершённых задач
  const completedTasksCount = tasks.filter(task => task.columnId === 'finished').length;
  const activeTasksCount = tasks.filter(task => ['backlog'].includes(task.columnId)).length;

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');

  if (!task) {
    return (
      <div>
        <p>Задача не найдена.</p>
        <CloseButton onClick={() => navigate(-1)} size={24} color="#333" />
      </div>
    );
  }

  const handleSave = () => {
    updateTask({
      id: task!.id,
      title,
      description
    });
    setEditing(false);
  };

  const handleDelete = () => {
    deleteTask(task!.id);
    navigate('/');
  };

  return (
    <div>
      {!editing ? (
        <>
          <div className={styles.taskDetail}>
            <div className={styles.closeButton}>
              <CloseButton
              onClick={() => navigate(-1)}
              size={24}
              color="#333"
            />
            </div>
            <div className={styles.taskDetailTitle}>
              <h2>{task.title}</h2>
              <p className={styles.taskDetailDescription}>{task.description ? task.description : 'This task has no description'}</p>
            </div>
            <div className={styles.buttonTaskDetail}>
              <button onClick={() => setEditing(true)}>Редактировать</button>
              <button onClick={handleDelete}>Удалить</button>
            </div>
          </div>
        </>
      ) : (
        <div  className={styles.taskChange}>
          <div className={styles.taskDetailChange}>
            <label style={{}}>Title</label>
            <input style={{width: '100%' }}value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className={styles.taskDetailChange}>
            <label>Description</label>
            <textarea 
             value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
            width: '100%',
            height: '390px',
            padding: '12px',
            boxSizing: 'border-box',
            border: 'none',
            fontFamily: 'inherit', // наследует шрифт от родителя
            fontSize: 'inherit'   // наследует размер шрифта от родителя
        }} />
          </div>
          <div className={styles.taskDetailChangeButton}>
            <button onClick={handleSave}>Сохранить</button>
            <button onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </div>
      )}

      <TaskFooter
        activeTasksCount={activeTasksCount}
        completedTasksCount={completedTasksCount}
        createdBy={task.createdBy}
        createdAt={task.createdAt}
        updatedAt={task.updatedAt}
        updatedBy={task.updatedBy}
      />
    </div>
  );
};

export default TaskDetail;