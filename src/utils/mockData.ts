//Добавляем явную типизацию для mockTasks
import { TasksState, ColumnsState } from "../types/types";

export const mockColumns: ColumnsState = [
  {id: 'backlog', title: 'Backlog'},
  {id: 'ready', title: 'Ready'},
  {id: 'in-progress', title: 'In progress'},
  {id: 'finished', title: 'Finished'}
];

export const mockTasks: TasksState = [
  // Задачи в колонке "Backlog"
  {
  id: 1,
  title: 'Провести аудит текущего интерфейса',
  description: 'Проверить удобство навигации и выявить проблемные места',
  columnId: 'backlog',
  createdAt: new Date('2024-01-15').toISOString(),
  createdBy: 'Администратор'
  },
  {
    id: 2,
    title: 'Добавить функцию экспорта отчётов в PDF',
    description: 'Реализовать возможность скачивания отчётов в формате PDF',
    columnId: 'backlog',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },
  {
    id: 3,
    title: 'Оптимизировать загрузку изображений',
    description: 'Уменьшить время загрузки медиаконтента на 30 %',
    columnId: 'backlog',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },

  // Задачи в колонке "Ready"
  {
    id: 4,
    title: 'Интегрировать платёжную систему',
    description: 'Подключить API платёжного шлюза и настроить транзакции',
    columnId: 'ready',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },
  {
    id: 5,
    title: 'Создать раздел FAQ',
    description: 'Собрать часто задаваемые вопросы и оформить в виде интерактивного раздела',
    columnId: 'ready',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },

  // Задачи в колонке "In progress"
  {
    id: 6,
    title: 'Исправить ошибки в мобильном приложении',
    description: 'Устранить баги, связанные с авторизацией на iOS',
    columnId: 'in-progress',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },
  {
    id: 7,
    title: 'Обновить дизайн главной страницы',
    description: 'Переработать визуальную концепцию и адаптировать под мобильные устройства',
    columnId: 'in-progress',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },

  // Задачи в колонке "Finished"
  {
    id: 8,
    title: 'Настроить резервное копирование данных',
    description: 'Автоматизировать процесс бэкапа на облачный сервер',
    columnId: 'finished',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  },
  {
    id: 9,
    title: 'Добавить поддержку тёмной темы',
    description: 'Реализовать переключение между светлой и тёмной темами интерфейса',
    columnId: 'finished',
    createdAt: new Date('2024-01-15').toISOString(),
    createdBy: 'Администратор'
  }
];