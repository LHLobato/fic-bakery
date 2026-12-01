import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_EDITORIAL } from '../../utils/motion';

interface AnimatedCounterProps {
  value: number;
  className?: string;
}

export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const prevRef = useRef(value);
  const direction = value >= prevRef.current ? 1 : -1;

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return (
    <span className={`relative inline-flex items-center justify-center overflow-hidden tabular-nums ${className ?? ''}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: direction * 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: direction * -6 }}
          transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface AnimatedCurrencyProps {
  value: number;
  formatted: string;
  className?: string;
}

export function AnimatedCurrency({ value, formatted, className }: AnimatedCurrencyProps) {
  const [pulse, setPulse] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    setPulse(true);
    const timer = window.setTimeout(() => setPulse(false), 260);
    return () => window.clearTimeout(timer);
  }, [value]);

  return (
    <motion.span
      animate={pulse ? { scale: [1, 1.05, 1] } : { scale: 1 }}
      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
      className={`inline-block tabular-nums transition-colors duration-200 ${
        pulse ? 'text-primary' : ''
      } ${className ?? ''}`}
    >
      {formatted}
    </motion.span>
  );
}
