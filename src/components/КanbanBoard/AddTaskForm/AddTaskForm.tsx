import React, { useState, useRef, useEffect } from 'react';
import styles from './AddTaskForm.module.css';

interface AddTaskFormProps {
  onAddTask: (title: string) => void;
  isTasksEmpty?: boolean;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask, isTasksEmpty }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [errors, setErrors] = useState<{ title?: string }>({});

  // Создаём ref для контейнера формы
  const formContainerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { title?: string } = {};
    const trimmedTitle = title.trim();

    if (!trimmedTitle) newErrors.title = 'Task title is required';
    if (trimmedTitle.length > 100) newErrors.title = 'Название не должно превышать 100 символов';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onAddTask(trimmedTitle);
      setTitle('');
      setIsEditing(false); // После успешного добавления скрываем поле ввода
    }
  };

  const handleAddClick = () => {
    setIsEditing(true);
  };

  // Обработчик кликов вне формы
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Проверяем, что клик был вне контейнера формы и форма сейчас активна
      if (
        formContainerRef.current &&
        !formContainerRef.current.contains(event.target as Node) &&
        isEditing
      ) {
        setIsEditing(false);
        setTitle(''); // Очищаем поле ввода
        setErrors({}); // Очищаем ошибки
      }
    };

    // Добавляем обработчик при монтировании компонента
    document.addEventListener('mousedown', handleClickOutside);

    // Удаляем обработчик при размонтировании
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isEditing]); // Зависимость: отслеживаем изменения isEditing

  return (
    <div className={styles.container} ref={formContainerRef}>
      {/* Кнопка «+ Add card», видна когда поле ввода скрыто */}
      {!isEditing && (
        <button
          type="button"
          className={styles.addButton}
          onClick={handleAddClick}
        >
          + Add card
        </button>
      )}

      {/* Форма с полем ввода, видна когда isEditing = true */}
      {isEditing && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            autoFocus
            className={`${styles.input} ${errors.title ? styles.error : ''}`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task title..."
          />
          {errors.title && <div className={styles.errorMessage}>{errors.title}</div>}
          <div className={styles.actions}>
            <button type="submit" className={styles.submitButton}>
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddTaskForm;