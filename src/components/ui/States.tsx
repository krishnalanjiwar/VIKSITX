import { FileX, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center text-[#f5f5f0]">
      <div className="w-12 h-12 rounded-full bg-[#18191c] border border-[#26282c] flex items-center justify-center mb-4 text-[#9ca3af]">
        {icon || <FileX size={24} />}
      </div>
      <h3 className="font-bebas text-[24px] text-white tracking-wide mb-1">{title}</h3>
      <p className="text-[13px] text-[#9ca3af] max-w-sm mb-5 leading-relaxed">{description}</p>
      {action && <Button variant="secondary" size="sm" onClick={action.onClick}>{action.label}</Button>}
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title = 'Something went wrong', description = 'We couldn\'t load this data. Please try again.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center text-[#f5f5f0]">
      <div className="w-12 h-12 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/30 flex items-center justify-center mb-4 text-[#22c55e]">
        <AlertCircle size={24} />
      </div>
      <h3 className="font-bebas text-[24px] text-white tracking-wide mb-1">{title}</h3>
      <p className="text-[13px] text-[#9ca3af] max-w-sm mb-5 leading-relaxed">{description}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          <RefreshCw size={14} />
          Try Again
        </Button>
      )}
    </div>
  );
}
