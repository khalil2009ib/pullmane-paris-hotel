import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  type: ToastType;
  message: string;
}

let toastId = 0;
const listeners = new Set<(toasts: ToastMessage[]) => void>();
let currentToasts: ToastMessage[] = [];

export function showToast(message: string, type: ToastType = 'success') {
  const id = ++toastId;
  currentToasts = [...currentToasts, { id, type, message }];
  listeners.forEach((l) => l(currentToasts));
  setTimeout(() => {
    currentToasts = currentToasts.filter((t) => t.id !== id);
    listeners.forEach((l) => l(currentToasts));
  }, 4000);
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const listener = (newToasts: ToastMessage[]) => setToasts(newToasts);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 rounded-xl bg-navy-900 px-5 py-3.5 text-sm text-cream-100 shadow-xl animate-slide-in"
        >
          {toast.type === 'success' && <CheckCircle2 className="h-5 w-5 text-gold-400" />}
          {toast.type === 'error' && <XCircle className="h-5 w-5 text-red-400" />}
          {toast.type === 'info' && <Info className="h-5 w-5 text-navy-200" />}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
