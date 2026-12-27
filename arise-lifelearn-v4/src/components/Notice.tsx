import type { ReactNode } from 'react';

interface Props {
  type: 'success' | 'error' | 'info';
  children: ReactNode;
}

// Shared success / error / info message box.
export default function Notice({ type, children }: Props) {
  return (
    <div className={`notice notice-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
