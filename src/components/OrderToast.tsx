import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShoppingBasket, X } from 'lucide-react';
import type { OrderActionFeedback } from '../hooks/useOrderState';
import { formatBRL } from '../utils/currency';
import { EASE_EDITORIAL } from '../utils/motion';

interface OrderToastProps {
  totalItemsCount: number;
  catalogTotal: number;
  lastAction: OrderActionFeedback | null;
}

export function OrderToast({ totalItemsCount, catalogTotal, lastAction }: OrderToastProps) {
  const [visible, setVisible] = useState(false);
  const [isOrderSectionInView, setIsOrderSectionInView] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const target = document.getElementById('fazer-pedido');
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsOrderSectionInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lastAction || totalItemsCount === 0 || isOrderSectionInView) {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 4500);
    return () => window.clearTimeout(timer);
  }, [lastAction, totalItemsCount, isOrderSectionInView]);

  const showToast = visible && totalItemsCount > 0 && !isOrderSectionInView;

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          className="fixed bottom-20 left-3 right-3 sm:bottom-5 sm:left-6 sm:right-auto z-40 sm:max-w-sm rounded-lg bg-surface-container border border-outline shadow-warm-lg p-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft inline-flex items-center justify-center shrink-0">
              <ShoppingBasket className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-label text-label-md text-on-surface truncate tabular-nums">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'itens'} •{' '}
                {formatBRL(catalogTotal)}
              </p>
              {lastAction && (
                <p className="font-body text-label-sm text-on-surface-variant truncate">
                  {lastAction.delta > 0 ? 'Adicionado: ' : 'Atualizado: '}
                  {lastAction.productName}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <a
              href="#fazer-pedido"
              onClick={() => setVisible(false)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm transition-colors duration-150 whitespace-nowrap"
            >
              <span>Ver meu pedido</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Fechar aviso"
              className="w-7 h-7 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
