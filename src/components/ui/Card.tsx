import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className, hover, onClick, padding = 'md' }: CardProps) {
  const paddings = { sm: 'p-3.5', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' };
  return (
    <div
      className={cn(
        'bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] text-[#f5f5f0]',
        paddings[padding],
        hover && 'hover:border-[#4b5563] transition-colors duration-150',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('font-bebas text-[22px] sm:text-[26px] tracking-wide text-white leading-none', className)}>{children}</h3>;
}

export function CardDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[13px] font-editorial italic text-[#9ca3af] mt-1', className)}>{children}</p>;
}
