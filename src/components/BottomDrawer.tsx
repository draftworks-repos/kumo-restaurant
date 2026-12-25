import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useDrawerState } from '../context/DrawerContext';

interface BottomDrawerProps {
  id: string;
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function BottomDrawer({ id, open, onClose, title, children, footer }: BottomDrawerProps) {
  const { registerDrawerOpen } = useDrawerState();

  useEffect(() => {
    registerDrawerOpen(open, id);
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      registerDrawerOpen(false, id);
      document.body.style.overflow = '';
    };
  }, [open, id, registerDrawerOpen]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#1d2b53]/45 backdrop-blur-[2px]"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex max-h-[86vh] w-full flex-col rounded-t-3xl bg-[#f7f8f4] shadow-kumo-lift">
        <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-[#1d2b53]/20" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-[#1d2b53]/12 px-6 py-4">
          <h2 id={`${id}-title`} className="font-display text-2xl font-semibold text-[#1d2b53]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1d2b53]/15 bg-white text-[#1d2b53] hover:bg-[#f7deda]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="border-t border-[#1d2b53]/12 bg-white px-6 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}
