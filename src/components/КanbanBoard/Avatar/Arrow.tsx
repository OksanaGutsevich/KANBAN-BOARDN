
import React from 'react';
import styles from './Arrow.module.css';

interface ArrowProps {
  isOpen: boolean;
}

export const Arrow: React.FC<ArrowProps> = ({ isOpen }) => {
  return (
    <div
      className={`${styles.arrow} ${isOpen ? styles.arrowUp : styles.arrowDown}`}
    />
  );
};

export {};