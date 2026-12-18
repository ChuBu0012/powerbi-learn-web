import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { FormulaItem } from '../../types/course';

interface FormulaCardProps {
  formula: FormulaItem;
  showWeekBadge?: boolean;
}

export function FormulaCard({ formula, showWeekBadge = false }: FormulaCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula.example);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <article className="apple-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
              {formula.tool} · {formula.category}
            </span>
            {showWeekBadge && (
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--apple-bg)', color: 'var(--apple-muted)' }}
              >
                Week {formula.weekId}
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-semibold">{formula.name}</h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="apple-btn-outline flex items-center gap-1.5 px-3 py-1 text-xs font-medium cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
        {formula.explanation}
      </p>

      <div className="mt-3 space-y-2">
        <div className="text-xs font-semibold" style={{ color: 'var(--apple-muted)' }}>
          Syntax
        </div>
        <pre className="apple-code overflow-x-auto p-3 text-xs">{formula.syntax}</pre>
        <div className="text-xs font-semibold" style={{ color: 'var(--apple-muted)' }}>
          Class Example ({formula.dataset})
        </div>
        <pre className="apple-code overflow-x-auto p-3 text-xs" style={{ color: 'var(--apple-primary)' }}>
          {formula.example}
        </pre>
      </div>

      <ol className="mt-4 space-y-1.5 pl-4 text-xs list-decimal" style={{ color: 'var(--apple-muted)' }}>
        {formula.steps.map((s, idx) => (
          <li key={idx}>{s}</li>
        ))}
      </ol>
    </article>
  );
}
