import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-[12px] font-mono font-bold text-[#d1d5db] uppercase tracking-wider">
            {label}{props.required && <span className="text-[#22c55e] ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 text-[14px] bg-[#18191c] border rounded-[var(--radius-md)] text-[#f5f5f0] placeholder:text-[#6b7280]',
            'focus:outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]',
            'disabled:bg-[#131416] disabled:text-[#6b7280] disabled:cursor-not-allowed',
            'transition-colors duration-150',
            error ? 'border-[#22c55e]' : 'border-[#26282c]',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...props}
        />
        {error && <p id={`${inputId}-error`} className="text-[11px] font-mono text-[#22c55e]" role="alert">{error}</p>}
        {hint && !error && <p id={`${inputId}-hint`} className="text-[11px] text-[#9ca3af]">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, className, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-[12px] font-mono font-bold text-[#d1d5db] uppercase tracking-wider">
            {label}{props.required && <span className="text-[#22c55e] ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 text-[14px] bg-[#18191c] border rounded-[var(--radius-md)] text-[#f5f5f0] placeholder:text-[#6b7280] resize-y min-h-[100px]',
            'focus:outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]',
            'disabled:bg-[#131416] disabled:text-[#6b7280]',
            error ? 'border-[#22c55e]' : 'border-[#26282c]',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          {...props}
        />
        {error && <p className="text-[11px] font-mono text-[#22c55e]" role="alert">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, id, className, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-[12px] font-mono font-bold text-[#d1d5db] uppercase tracking-wider">
            {label}{props.required && <span className="text-[#22c55e] ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3.5 py-2.5 text-[14px] bg-[#18191c] border rounded-[var(--radius-md)] text-[#f5f5f0]',
            'focus:outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]',
            'disabled:bg-[#131416] disabled:text-[#6b7280]',
            error ? 'border-[#22c55e]' : 'border-[#26282c]',
            className
          )}
          {...props}
        >
          {options.map(o => (
            <option key={o.value} value={o.value} className="bg-[#18191c] text-[#f5f5f0]">{o.label}</option>
          ))}
        </select>
        {error && <p className="text-[11px] font-mono text-[#22c55e]" role="alert">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';
