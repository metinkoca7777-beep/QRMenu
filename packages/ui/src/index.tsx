import { PropsWithChildren } from 'react';

export function Card({ children }: PropsWithChildren) {
  return <div className="rounded-2xl bg-white p-4 shadow-sm">{children}</div>;
}

export function Badge({ children }: PropsWithChildren) {
  return <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">{children}</span>;
}
