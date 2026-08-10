import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Column<T> {
  key: string;
  header: string;
  className?: string;
  headerClassName?: string;
  render?: (row: T, index: number) => ReactNode;
  sortable?: boolean;
  sortAccessor?: (row: T) => string | number;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  emptyState?: ReactNode;
  className?: string;
  compact?: boolean;
}

export function Table<T>({
  columns,
  data,
  rowKey,
  onRowClick,
  emptyState,
  className,
  compact = false,
}: TableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className={cn('overflow-x-auto -mx-5 px-5', className)}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-navy-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'text-left text-xs font-semibold text-navy-500 uppercase tracking-wide pb-3',
                  compact ? 'px-3 first:pl-0 last:pr-0' : 'px-4 first:pl-0 last:pr-0',
                  col.headerClassName
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={rowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'border-b border-navy-100 last:border-0 transition-colors',
                onRowClick && 'cursor-pointer hover:bg-navy-50/60'
              )}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    'text-sm text-navy-700 py-3',
                    compact ? 'px-3 first:pl-0 last:pr-0' : 'px-4 first:pl-0 last:pr-0',
                    col.className
                  )}
                >
                  {col.render ? col.render(row, index) : (row as Record<string, unknown>)[col.key] as ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type { Column };
