import React from 'react';

interface CloseButtonProps {
  onClick: () => void;
  size?: number;
  color?: string;
  className?: string; // добавляем опциональное поле
}

export const CloseButton: React.FC<CloseButtonProps> = ({ onClick, size = 24, color = '#333', className = '' }) => (
  <button
    onClick={onClick}
    style={{
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}
    aria-label="Закрыть"
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

export {};