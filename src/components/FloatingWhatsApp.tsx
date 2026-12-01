import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DEFAULT_CONTACT_MESSAGE } from '../config/bakery';
import { SPRING_SOFT } from '../utils/motion';
import { buildWhatsAppUrl } from '../utils/whatsappBuilder';
import { WhatsAppIcon } from './ui/BrandIcons';

export function FloatingWhatsApp() {
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), prefersReducedMotion ? 0 : 1200);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (!ready) {
    return null;
  }

  const href = buildWhatsAppUrl(DEFAULT_CONTACT_MESSAGE);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={SPRING_SOFT}
      className="fixed bottom-5 right-5 z-40"
    >
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-whatsapp/25 animate-ping [animation-duration:3.2s] pointer-events-none"
        />
      )}

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale no WhatsApp com a Cake10 Padaria e Confeitaria"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        className="relative inline-flex items-center justify-center rounded-full bg-whatsapp text-on-whatsapp shadow-warm-lg p-3.5 sm:px-4 sm:py-3.5 transition-shadow duration-200 hover:brightness-95"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <motion.span
          initial={false}
          animate={
            hovered
              ? { width: 'auto', opacity: 1, marginLeft: 8 }
              : { width: 0, opacity: 0, marginLeft: 0 }
          }
          transition={{ duration: 0.2 }}
          className="hidden sm:inline-block overflow-hidden whitespace-nowrap font-label text-label-md"
        >
          Fale no WhatsApp
        </motion.span>
      </motion.a>
    </motion.div>
  );
}
