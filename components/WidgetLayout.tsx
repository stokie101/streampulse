
import React from 'react';

interface WidgetLayoutProps {
  children: React.ReactNode;
  transparent?: boolean;
}

export const WidgetLayout: React.FC<WidgetLayoutProps> = ({ children, transparent = true }) => {
  return (
    <div className={`w-full h-full flex items-center justify-center ${transparent ? 'bg-transparent' : 'bg-zinc-900'}`}>
      {children}
    </div>
  );
};
