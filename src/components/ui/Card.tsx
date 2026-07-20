import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(({
  className,
  glass = true,
  hoverEffect = false,
  children,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl p-6 transition-all duration-300 border',
        glass 
          ? 'bg-slate-900/60 backdrop-blur-xl border-slate-800/80 shadow-xl shadow-black/20' 
          : 'bg-slate-900 border-slate-800',
        hoverEffect && 'hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';
