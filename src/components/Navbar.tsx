import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ShoppingBasket } from 'lucide-react';
import { BAKERY_NAME, DEFAULT_CONTACT_MESSAGE } from '../config/bakery';
import { SPRING_TACTILE } from '../utils/motion';
import { buildWhatsAppUrl } from '../utils/whatsappBuilder';
import { Cake10LogoMark, WhatsAppIcon } from './ui/BrandIcons';

interface NavbarProps {
  totalItemsCount: number;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'A Cake10' },
  { href: '#cardapio', label: 'Cardápio & Produtos' },
  { href: '#fazer-pedido', label: 'Fazer Pedido' },
  { href: '#onde-estamos', label: 'Onde Estamos' },
];

export function Navbar({ totalItemsCount }: NavbarProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  useEffect(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  const whatsappContactHref = buildWhatsAppUrl(DEFAULT_CONTACT_MESSAGE);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBE0EA]/92 backdrop-blur-md border-b border-surface-variant shadow-warm'
          : 'bg-surface/92 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-3 sm:px-gutter-lg h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-gutter-md">
        <a
          href="#inicio"
          className="flex items-center gap-gutter-sm text-on-surface hover:opacity-90 transition-opacity duration-150 min-w-0"
        >
          <Cake10LogoMark className="w-10 h-10 sm:w-11 sm:h-11" />
          <div className="min-w-0">
            <span className="block font-headline text-title-lg sm:text-headline-sm tracking-tight text-on-surface leading-none truncate">
              {BAKERY_NAME}
            </span>
            <span className="hidden sm:block font-label text-label-sm text-on-surface-variant mt-0.5 truncate">
              Padaria e Confeitaria
            </span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1.5 font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-200 ease-out"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#fazer-pedido"
            className="inline-flex items-center justify-center gap-gutter-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary-hover transition-colors duration-150"
          >
            <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md hidden sm:inline">Fazer Pedido</span>
            <AnimatePresence mode="popLayout">
              {totalItemsCount > 0 && (
                <motion.span
                  key={totalItemsCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [1, 1.3, 1], opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={SPRING_TACTILE}
                  aria-label={`${totalItemsCount} itens no pedido`}
                  className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-surface-container text-on-surface font-label text-label-sm tabular-nums"
                >
                  {totalItemsCount}
                </motion.span>
              )}
            </AnimatePresence>
          </a>

          <a
            href={whatsappContactHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity duration-150"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>
        </div>
      </div>

      <nav
        aria-label="Atalhos"
        className="lg:hidden px-3 sm:px-gutter-md py-2.5 border-t border-surface-variant bg-surface-container-low/95 flex items-center justify-between gap-5 overflow-x-auto no-scrollbar"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-label text-label-sm text-on-surface-variant hover:text-on-surface whitespace-nowrap py-1"
          >
            {link.label === 'Cardápio & Produtos' ? 'Cardápio' : link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
