import type { ReactNode } from 'react';

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="neu-inset muted" style={{ textAlign: 'center' }}>
      {children}
    </div>
  );
}
