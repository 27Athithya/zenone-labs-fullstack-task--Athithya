import { useSyncExternalStore } from 'react';

export const primaryButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-light-primary px-4 py-2 text-label-lg text-white shadow-sm hover:opacity-90';
export const fieldClass = 'min-w-0 rounded-md border border-light-outline-variant bg-light-background px-3 py-2 text-body-sm focus-visible:outline-light-primary';
export const panelClass = 'min-w-0 rounded-lg border border-light-outline-variant bg-white p-3 shadow-sm sm:p-gutter-lg';

export function formatDate(date: string) {
  return date ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date)) : 'No due date';
}

export function localDateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function subscribeToDay(callback: () => void) {
  const timer = window.setInterval(callback, 60_000);
  return () => window.clearInterval(timer);
}

export function useLocalToday() {
  return useSyncExternalStore(subscribeToDay, () => localDateKey(new Date()), () => '');
}
