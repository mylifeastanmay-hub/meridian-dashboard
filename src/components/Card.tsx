import { GripVertical, Settings, X } from 'lucide-react';
import type { ReactNode } from 'react';

interface CardProps { children: ReactNode; className?: string; }
interface CardHeaderProps { title: string; onSettings?: () => void; onClose?: () => void; children?: ReactNode; }
interface CardBodyProps { children: ReactNode; className?: string; }

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-[var(--bg-surface)] border border-[var(--border-base)] rounded-xl shadow-sm overflow-hidden flex flex-col h-full ${className}`}>
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ title, onSettings, onClose, children }: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between px-3 py-2 bg-[var(--widget-header)] border-b border-[var(--border-base)] gap-2 min-h-[40px]">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <div className="widget-drag-handle cursor-grab active:cursor-grabbing p-0.5 rounded hover:bg-[var(--border-base)] transition-colors">
          <GripVertical className="w-3.5 h-3.5 text-[var(--text-muted)]" />
        </div>
        <h3 className="text-xs font-semibold text-[var(--text-bright)] truncate">{title}</h3>
      </div>
      <div className="flex items-center gap-1">
        {children}
        {onSettings && (
          <button onClick={onSettings} className="p-1 rounded hover:bg-[var(--border-base)] transition-colors">
            <Settings className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </button>
        )}
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-[var(--color-alert-red)] hover:text-white transition-colors">
            <X className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </button>
        )}
      </div>
    </div>
  );
};

Card.Body = function CardBody({ children, className = '' }: CardBodyProps) {
  return <div className={`flex-1 overflow-auto p-3 ${className}`}>{children}</div>;
};
