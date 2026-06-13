import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { cn } from '@/lib/format';
import type { PaginationMeta } from '@/types';

interface PaginationProps {
  meta: PaginationMeta;
  onChange: (page: number) => void;
}

/** Accessible numeric pagination with prev/next. */
export const Pagination = ({ meta, onChange }: PaginationProps) => {
  if (meta.totalPages <= 1) return null;

  const pages = Array.from({ length: meta.totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === meta.totalPages || Math.abs(p - meta.page) <= 1,
  );

  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        className="btn-ghost px-3 py-2 disabled:opacity-40"
        onClick={() => onChange(meta.page - 1)}
        disabled={!meta.hasPrevPage}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>

      {pages.map((p, idx) => {
        const prev = pages[idx - 1];
        const gap = prev && p - prev > 1;
        return (
          <span key={p} className="flex items-center gap-2">
            {gap && <span className="px-1 text-slate-400">…</span>}
            <button
              type="button"
              onClick={() => onChange(p)}
              aria-current={p === meta.page ? 'page' : undefined}
              className={cn(
                'h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition',
                p === meta.page
                  ? 'bg-navy text-white shadow-glass'
                  : 'text-navy hover:bg-pink-light',
              )}
            >
              {p}
            </button>
          </span>
        );
      })}

      <button
        type="button"
        className="btn-ghost px-3 py-2 disabled:opacity-40"
        onClick={() => onChange(meta.page + 1)}
        disabled={!meta.hasNextPage}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </nav>
  );
};
