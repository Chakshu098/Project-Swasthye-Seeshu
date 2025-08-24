import React from 'react';
import logoImg from './swaas.png'; // corrected relative path

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  return (
    <img 
      src={logoImg} 
      alt="Swasthya Seeshu Logo" 
      className={`${sizeClasses[size]} ${className} object-contain`}
    />
  );
};

export default Logo;
