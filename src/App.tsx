import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import { mockColumns, mockTasks } from './utils/mockData';
import { ColumnsState, TasksState } from './types/types';
import { User, ColumnId, Task } from './types/types';
import Avatar from './components/КanbanBoard/Avatar/Avatar';
import KanbanBoard from './components/КanbanBoard/KanbanBoard';
import { KanbanProvider } from './context/KanbanContext';
import TaskDetail from './components/КanbanBoard/TaskDetail/TaskDetail';
import styles from './App.module.css';
import { useClickOutside } from './hook/useClickOutside';
import { Arrow } from './components/КanbanBoard/Avatar/Arrow';
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Caveat:wght@400..700&family=Roboto:ital,wght@0,100..900;1,100..900&family=Ruslan+Display&display=swap"></link>

export function App() {

  const [columns] = useState<ColumnsState>(mockColumns);
  // Инициализируем задачи из localStorage, если есть, иначе из mockTasks
  const TASKS_STORAGE_KEY = 'kanban_tasks';

  const loadTasks = (): TasksState => {
    try {
      const raw = localStorage.getItem(TASKS_STORAGE_KEY);
      if (!raw) return mockTasks;
      const parsed = JSON.parse(raw) as TasksState;
      return parsed;
    } catch (e) {
      console.warn('Failed to load tasks from localStorage, falling back to mockTasks', e);
      return mockTasks;
    }
  };

  const [tasks, setTasks] = useState<TasksState>(loadTasks);

  // Сохраняем задачи в localStorage при каждом изменении
  React.useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.warn('Failed to save tasks to localStorage', e);
    }
  }, [tasks]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(menuRef, () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  });

const addTask = (columnId: ColumnId, title: string) => {
  const newTask: Task = {
    id: Date.now(),
    columnId,
    title,
    description: '',
    createdAt: new Date().toISOString(), // обязательное поле
    createdBy: currentUser || 'Unknown' // обязательное поле; currentUser — имя текущего пользователя
  };
  setTasks(prev => [...prev, newTask]);
};

  // Добавляем обработчик перемещения задачи (onMoveTask)
  const moveTask = (taskId: number, toColumnId: ColumnId) => {
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, columnId: toColumnId } : t)));
  };

  const updateTask = (updated: Partial<Task> & { id: number }) => {
    setTasks(prev => prev.map(t => (t.id === updated.id ? { ...t, ...updated } : t)));
  };

  const deleteTask = (taskId: number) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  // Данные пользователя для аватара
  // Явно указываем тип переменной user
  const currentUser: User = {
    name: 'Анна Иванова',
    avatarUrl: ''
  };

  return (
    <BrowserRouter>
  <KanbanProvider value={{ columns, tasks, setTasks, addTask, moveTask, updateTask, deleteTask }}>
        <div className={styles.appContainer}>
  
      <header className={styles.headerWrapper}>
        <div className={styles.header}>
          <h1 className={styles.boardTitle}>Awesome Kanban Board</h1>
          
<div className={styles.userProfile}>
  <div className={styles.avatarContainer}>
    <button
      className={styles.avatarButton}
      onClick={() => setIsMenuOpen(!isMenuOpen)}
      aria-label="User profile"
    >
      <Avatar
        name={currentUser.name}
        src={currentUser.avatarUrl || undefined}
        size={40}
      />
    </button>

    <button
      className={styles.arrowButton}
      onClick={() => setIsMenuOpen(!isMenuOpen)}
      aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
    >
      <Arrow isOpen={isMenuOpen} />
    </button>
  </div>

  {isMenuOpen && (
    <div className={styles.profileMenu} ref={menuRef} role="menu">
      <div className={styles.menuHeader}>
        <Avatar name={currentUser.name} size={40} />
        <div className={styles.userName}>{currentUser.name}</div>
      </div>
      <button className={styles.menuItem} role="menuitem">Profile</button>
      <button className={styles.menuItem} role="menuitem">Log Out</button>
    </div>
  )}
</div>

        </div>
      </header>
      
     <main className={styles.boardMain}>
          <Routes>
          <Route
            path="/"
            element={
              <KanbanBoard
                columns={columns}
                tasks={tasks}
                onAddTask={addTask}      // <- передаём функцию добавления
                  onMoveTask={moveTask}    // <- передаём функцию перемещения
              />
            }
          />
          <Route
            path="/task/:taskId"
            element={<TaskDetail />}
          />
        </Routes>
      </main>
    </div>
      </KanbanProvider>
    </BrowserRouter>
  );
}

export {};