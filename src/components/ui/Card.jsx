import { cn } from '../../utils';

export default function Card({ children, className, glass = false, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'card p-6',
        glass && 'glass',
        hover && 'hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
