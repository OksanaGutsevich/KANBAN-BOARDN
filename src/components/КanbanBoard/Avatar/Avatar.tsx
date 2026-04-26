import React from 'react';
import { User } from '../../../types/types';
import './Avatar.css';
// Импортируем картинку
import defaultAvatar from './avatar.png';

interface AvatarProps {
  user?: User;
  name: string;
  src?: string;
  size?: number;
  className?: string;
  showInitials?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({
  user,
  name,
  src,
  size = 30,
  className = '',
  showInitials = false
}) => {
  const displayName = user?.name || name;
  // Приоритет: user.avatarUrl → src → defaultAvatar
  const displaySrc = user?.avatarUrl || src || defaultAvatar;

  const getInitials = () => {
    const names = displayName.split(' ').filter(name => name.length > 0);
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    } else if (names.length === 1) {
      return names[0][0].toUpperCase();
    }
    return '';
  };

  const style = {
    width: size,
    height: size,
    minWidth: size,
    minHeight: size
  };

  return (
    <div className={`avatar ${className}`} style={style}>
      <img
        src={displaySrc}
        alt={`Avatar of ${displayName}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: '50%'
        }}
        onError={(e) => {
          // Если картинка не загрузилась (например, неверный URL в user.avatarUrl), показываем инициалы
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
      {!displaySrc && showInitials && (
        <span
          className="avatar-initials"
          style={{
            lineHeight: `${size}px`
          }}
        >
          {getInitials()}
        </span>
      )}
    </div>
  );
};

export default Avatar;