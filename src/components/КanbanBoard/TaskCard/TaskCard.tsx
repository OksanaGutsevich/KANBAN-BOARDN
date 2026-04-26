
import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './TaskCard.module.css';


export interface TaskCardProps {
    id: number;
    title: string;
    description?: string;
    columnId?: string; // optional
    columns?: { id: string; title: string }[]; // optional
    onMoveTask?: (taskId: number, toColumnId: string) => void; // optional
}

const TaskCard: React.FC<TaskCardProps> = ({ id, title, description }) => {
    const navigate = useNavigate();
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData('text', id.toString());
    };

    const openDetail = () => navigate(`/task/${id}`);

    return (
        <div
            className={styles.taskCard}
            draggable
            onDragStart={handleDragStart}
            onClick={openDetail}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') openDetail(); }}
        >
            <h4 className={styles.taskTitle}>{title}</h4>
            <p className={`${styles.taskDescription} ${styles.hidden}`}>{description || ''}</p>
        </div>
    );
};

export default TaskCard;