import { FC, ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export const Container: FC<ContainerProps> = ({ children, className = '' }) => (
  <div className={`relative mx-auto scroll-my-12 overflow-auto p-4 print:p-2 md:p-16 ${className}`}>
    {children}
  </div>
);