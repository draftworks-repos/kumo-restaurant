import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, ShoppingBag, Phone, Calendar, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildChatUrl } from '../utils/chat';
import { useDrawerState } from '../context/DrawerContext';

export function FloatingActionButton() {
  const [open, setOpen] = useState(false);
  const { hasOpenDrawer } = useDrawerState();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasOpenDrawer && open) {
      setOpen(false);
    }
  }, [hasOpenDrawer, open]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  if (hasOpenDrawer) {
    return null;
  }

  const orderUrl = buildChatUrl(
    'Hello Kumo, I would like to place an order. Could you share today’s fresh specials?'
  );

  const actions = [
    {
      label: 'Order',
      href: orderUrl,
      external: true,
      icon: ShoppingBag,
      tone: 'bg-white text-[#1d2b53] hover:bg-[#f7deda]',
    },
    {
      label: 'Call',
      href: `tel:${SITE_CONFIG.phone}`,
      external: false,
      icon: Phone,
      tone: 'bg-white text-[#1d2b53] hover:bg-[#f7deda]',
    },
    {
      label: 'Reserve',
      to: '/reserve',
      icon: Calendar,
      tone: 'bg-white text-[#1d2b53] hover:bg-[#f7deda]',
    },
    {
      label: 'Directions',
      href: SITE_CONFIG.mapLink,
      external: true,
      icon: MapPin,
      tone: 'bg-white text-[#1d2b53] hover:bg-[#f7deda]',
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7"
    >
      {open && (
        <div
          role="menu"
          aria-label="Quick actions"
          className="flex flex-col items-end gap-2.5"
        >
          {actions.map((action, index) => {
            const Icon = action.icon;
            const commonClass = `flex items-center gap-3 rounded-2xl border border-[#1d2b53]/12 px-4 py-2.5 text-sm font-semibold shadow-kumo transition-all duration-200 hover:-translate-x-0.5 ${action.tone}`;
            const style = { transitionDelay: `${(actions.length - index) * 20}ms` };

            if ('to' in action && action.to) {
              return (
                <Link
                  key={action.label}
                  to={action.to}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  style={style}
                  className={commonClass}
                >
                  <span>{action.label}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f7deda] text-[#1d2b53]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            }

            return (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                role="menuitem"
                onClick={() => setOpen(false)}
                style={style}
                className={commonClass}
              >
                <span>{action.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f7deda] text-[#1d2b53]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-[#f7f8f4] shadow-kumo-lift transition-all duration-200 hover:scale-105 ${
          open ? 'bg-[#1d2b53]' : 'bg-[#d9432b] hover:bg-[#b93520]'
        }`}
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Plus className="h-6 w-6" aria-hidden="true" />}
      </button>
    </div>
  );
}
