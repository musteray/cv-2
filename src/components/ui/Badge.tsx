import { ReactNode, FC } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Badge: FC<BadgeProps> = ({ children, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-blue-100 text-blue-700',
    secondary: 'bg-gray-100 text-gray-700'
  };

  return (
    <span className={`px-2 py-1 ${variants[variant]} text-xs rounded`}>
      {children}
    </span>
  );
};