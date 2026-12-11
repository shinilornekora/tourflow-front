import type { ReactNode } from 'react';

export function Badge({
  tone = 'info',
  children,
}: {
  tone?: 'ok' | 'bad' | 'info' | 'warn';
  children: ReactNode;
}) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
