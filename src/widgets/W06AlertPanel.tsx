import { useState } from 'react';
import { initialAlerts } from '../data';
import { AlertTriangle, Info, AlertOctagon, Check } from 'lucide-react';

const severityConfig: Record<string, { icon: typeof Info; border: string; bg: string }> = {
  info: { icon: Info, border: 'border-l-blue-500', bg: 'bg-blue-500/5' },
  warning: { icon: AlertTriangle, border: 'border-l-amber-500', bg: 'bg-amber-500/5' },
  critical: { icon: AlertOctagon, border: 'border-l-red-500', bg: 'bg-red-500/5' },
};

export function W06AlertPanel() {
  const [ack, setAck] = useState<Set<string>>(new Set());

  const sorted = [...initialAlerts].sort((a, b) => {
    const sev = { critical: 0, warning: 1, info: 2 };
    return (sev[a.severity] ?? 2) - (sev[b.severity] ?? 2);
  });

  return (
    <div className="space-y-1.5 overflow-auto h-full">
      {sorted.map(a => {
        const cfg = severityConfig[a.severity] || severityConfig.info;
        const Icon = cfg.icon;
        const isAck = ack.has(a.alertId);
        return (
          <div key={a.alertId} className={`p-2 rounded-lg border-l-4 ${cfg.border} ${cfg.bg} ${a.severity === 'critical' && !isAck ? 'animate-pulse' : ''} transition-all ${isAck ? 'opacity-50' : ''}`}>
            <div className="flex items-start gap-2">
              <Icon className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-[var(--text-bright)] leading-tight">{a.message}</p>
                <p className="text-[8px] text-[var(--text-muted)] mt-0.5">{a.relatedEntity} · {new Date(a.triggeredAt).toLocaleTimeString()}</p>
              </div>
              {!isAck && (
                <button onClick={() => setAck(new Set([...ack, a.alertId]))} className="p-0.5 rounded hover:bg-[var(--border-base)] transition-colors">
                  <Check className="w-3 h-3 text-[var(--text-muted)]" />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
