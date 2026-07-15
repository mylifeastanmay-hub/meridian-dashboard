import { initialNews } from '../data';

const sentimentDot: Record<string, string> = { positive: 'bg-green-500', negative: 'bg-red-500', neutral: 'bg-gray-400' };

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function W05NewsFeed() {
  return (
    <div className="space-y-2 overflow-auto h-full">
      {initialNews.map(n => (
        <div key={n.articleId} className="p-2 rounded-lg bg-[var(--widget-header)] border border-[var(--border-base)]/30 hover:border-[var(--border-base)] transition-colors">
          <div className="flex items-start gap-2">
            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${sentimentDot[n.sentiment]}`} />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold text-[var(--text-bright)] leading-tight">{n.headline}</p>
              <p className="text-[9px] text-[var(--text-muted)] mt-0.5">{n.source} · {timeAgo(n.publishedAt)}</p>
              <div className="flex gap-1 mt-1 flex-wrap">
                {n.relevantTickers.map(t => (
                  <span key={t} className="px-1.5 py-0.5 text-[8px] font-bold rounded bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
