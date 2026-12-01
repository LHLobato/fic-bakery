import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Clock, MapPin, Store } from 'lucide-react';
import {
  ADDRESS_SHORT,
  BAKERY_SLOGAN,
  BAKERY_TAGLINE,
  FOUNDED_YEAR,
  HOURS,
} from '../config/bakery';
import { EASE_EDITORIAL, staggerContainer } from '../utils/motion';
import { buildWhatsAppUrl } from '../utils/whatsappBuilder';
import { WhatsAppIcon } from './ui/BrandIcons';
import { ProductImage } from './ui/ProductImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 20]);

  const directOrderHref = buildWhatsAppUrl(
    'Olá! Gostaria de fazer um pedido na Cake10 Padaria e Confeitaria.',
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="py-6 sm:py-gutter-xl lg:py-section bg-gradient-to-b from-[#F7D4E3]/70 via-surface to-surface"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col items-start gap-gutter-lg"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EASE_EDITORIAL },
                },
              }}
              className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-surface-container border border-surface-variant"
            >
              <span className="w-2 h-2 rounded-full bg-accent-rose" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-surface-variant">
                Desde {FOUNDED_YEAR} no Jardim América • {BAKERY_TAGLINE}
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: EASE_EDITORIAL },
                },
              }}
              className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] lg:text-display-lg text-on-surface text-balance tracking-[-0.5px] lg:tracking-[-0.75px]"
            >
              {BAKERY_SLOGAN}
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE_EDITORIAL },
                },
              }}
              className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty max-w-prose"
            >
              Pães quentinhos saindo a toda hora, bolos trufados e caseiros, doces finos e salgados
              na nossa esquina do Jardim América. Monte seu pedido por aqui, envie direto para o
              WhatsApp da Cake10 e retire no balcão sem fila.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE_EDITORIAL },
                },
              }}
              className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto"
            >
              <motion.a
                href="#fazer-pedido"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary-hover transition-colors duration-150 font-label text-label-lg"
              >
                <span>Montar meu Pedido</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={directOrderHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded-full bg-surface-container text-on-surface border border-outline-strong hover:bg-surface-variant transition-colors duration-150 font-label text-label-lg"
              >
                <WhatsAppIcon className="w-5 h-5 text-whatsapp shrink-0" />
                <span>Falar no WhatsApp</span>
              </motion.a>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE_EDITORIAL },
                },
              }}
              className="w-full pt-gutter-lg mt-gutter-sm border-t border-surface-variant grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm">
                <Clock className="w-5 h-5 text-primary-text shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Horário</p>
                  <p className="font-label text-label-md text-on-surface">{HOURS.shortSummary}</p>
                </div>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <MapPin className="w-5 h-5 text-primary-text shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Endereço</p>
                  <p className="font-label text-label-md text-on-surface">{ADDRESS_SHORT}</p>
                </div>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <Store className="w-5 h-5 text-primary-text shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Retirada</p>
                  <p className="font-label text-label-md text-on-surface">
                    Pagamento apenas na retirada
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
              style={{ y: imageParallaxY }}
              className="rounded-lg overflow-hidden border border-surface-variant bg-surface-container p-gutter-sm shadow-warm"
            >
              <ProductImage
                src="/images/cake10/hero-paes.jpg"
                alt="Pão francês quentinho da Cake10 com o saquinho rosa oficial da padaria"
                loading="eager"
                className="w-full aspect-[4/3] object-cover rounded-md"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
