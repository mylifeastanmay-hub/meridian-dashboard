import { useState } from 'react';
import type { ReactNode } from 'react';

interface TooltipProps { content: string; position?: 'top' | 'bottom'; children: ReactNode; }

const posClasses = { top: 'bottom-full left-1/2 -translate-x-1/2 mb-1.5', bottom: 'top-full left-1/2 -translate-x-1/2 mt-1.5' };

export function Tooltip({ content, position = 'top', children }: TooltipProps) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className={`absolute z-50 px-2 py-1 text-[10px] font-medium rounded bg-[var(--text-bright)] text-[var(--bg-base)] whitespace-nowrap pointer-events-none ${posClasses[position]}`}>
          {content}
        </div>
      )}
    </div>
  );
}
