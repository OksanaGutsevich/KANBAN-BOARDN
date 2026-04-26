
// Объявляем модули с расширением .module.css
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Аналогично для SCSS, если используете
declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// Для обычных CSS‑файлов (глобальные стили)
declare module '*.css' {
  // Пустой модуль — просто для избежания ошибок импорта
  const value: any;
  export default value;
}