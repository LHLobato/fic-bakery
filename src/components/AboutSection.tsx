import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FOUNDED_YEAR } from '../config/bakery';
import { EASE_EDITORIAL } from '../utils/motion';
import { ProductImage } from './ui/ProductImage';
import { Reveal } from './ui/Reveal';

interface GallerySlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const GALLERY_SLIDES: GallerySlide[] = [
  {
    src: '/images/cake10/fachada-cake10.jpg',
    alt: 'Fachada da Cake10 Padaria e Confeitaria na esquina da Rua Dr. Coutinho Cavalcante com a Rua Equador',
    title: 'Esquina tradicional no Jardim América',
    caption:
      'Na Rua Dr. Coutinho Cavalcante, 1700, a casa conta com varanda coberta, rampa de acessibilidade e estacionamento fácil bem em frente.',
  },
  {
    src: '/images/cake10/interior-vitrine.jpg',
    alt: 'Balcão interno da Cake10 com pães doces embalados com selo da casa e bolos em exposição',
    title: 'Vitrine farta para levar ou comer aqui',
    caption:
      'Prateleiras abastecidas ao longo do dia com broas, pães doces, bolos caseiros, tortinhas de frutas, bombas e salgados variados.',
  },
  {
    src: '/images/cake10/tortinhas-frutas.jpg',
    alt: 'Tortinhas de frutas frescas com creme de confeiteiro e castanhas na vitrine da Cake10',
    title: 'Tortinhas, bolos de vitrine e encomendas',
    caption:
      'Do tradicional bolo de cenoura com chocolate ao Bolo Trufado 50% cacau, tortinhas de frutas frescas e Bolo Cake10 para festas e encontros.',
  },
  {
    src: '/images/cake10/sonho-creme.jpg',
    alt: 'Bandeja de sonhos de creme tradicional e donuts confeitados na vitrine da Cake10',
    title: 'Sonhos de creme, bombas e café da tarde',
    caption:
      'Além das encomendas de confeitaria, a vitrine recebe sonhos de creme, donuts, croissants salgados de 4 queijos e pão na chapa na hora.',
  },
];

const COUNTER_SCHEDULE = [
  { time: '06h00', detail: 'Abertura com pão francês quentinho, pão de queijo e café na hora.' },
  { time: '10h00', detail: 'Vitrine completa de bolos caseiros, trufados, bombas e doces finos.' },
  { time: '16h00', detail: 'Fornada da tarde com croissants salgados, baguetes e rabanadas.' },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = GALLERY_SLIDES.length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndex) return;
      const forwardDist = (normalized - activeIndex + totalSlides) % totalSlides;
      const backwardDist = (activeIndex - normalized + totalSlides) % totalSlides;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides],
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, totalSlides]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const currentSlide = GALLERY_SLIDES[activeIndex];

  return (
    <section
      id="sobre"
      className="py-gutter-xl lg:py-section border-t border-surface-variant bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
            <p className="font-label text-label-sm text-primary-text uppercase tracking-wider">
              Nossa história • Desde {FOUNDED_YEAR} em São José do Rio Preto
            </p>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Padaria e confeitaria de bairro com tradição em pães, bolos e doces.
            </h2>

            <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-variant text-pretty">
              <p>
                Desde {FOUNDED_YEAR}, a Cake10 faz parte da rotina de quem passa pelo Jardim
                América logo cedo. O movimento começa às seis da manhã com pão francês crocante,
                pão na chapa e pão de queijo para começar o dia sem pressa.
              </p>
              <p>
                Ao longo do expediente, a confeitaria assume o balcão com bolos caseiros e festivos
                (como o Bolo Cake10, Bolo Trufado 50% cacau, Cenoura e Amendoim), além de camafeu
                de nozes, bombas recheadas, tortinhas de frutas, rabanada tradicional e croissants
                salgados de frango, pizza e quatro queijos.
              </p>
              <p>
                Quem prefere agilidade pode separar a encomenda por aqui mesmo, enviar pelo
                WhatsApp e retirar tudo pronto no balcão da loja.
              </p>
            </div>

            <div className="mt-gutter-sm pt-gutter-md border-t border-surface-variant">
              <p className="font-label text-label-sm text-primary-text uppercase tracking-wider mb-gutter-sm">
                Ritmo do balcão
              </p>
              <dl className="divide-y divide-surface-variant">
                {COUNTER_SCHEDULE.map((slot) => (
                  <div
                    key={slot.time}
                    className="py-2.5 flex items-baseline gap-gutter-md text-body-sm"
                  >
                    <dt className="font-title font-semibold text-on-surface tabular-nums shrink-0 w-14">
                      {slot.time}
                    </dt>
                    <dd className="font-body text-on-surface-variant">{slot.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div
              role="region"
              aria-roledescription="carrossel"
              aria-label="Galeria de fotos da Cake10"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="rounded-lg border border-surface-variant bg-surface-container p-gutter-sm sm:p-gutter-md shadow-warm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="relative overflow-hidden rounded-md bg-surface-container-low aspect-[4/3] sm:aspect-[16/10]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={currentSlide.src}
                    custom={direction}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? 24 : -24 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? -24 : 24 }
                    }
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.15}
                    onDragEnd={handleDragEnd}
                    className="w-full h-full cursor-grab active:cursor-grabbing"
                  >
                    <ProductImage
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      loading="eager"
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-2.5 sm:inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior da Cake10"
                    className="pointer-events-auto w-10 h-10 rounded-full bg-surface-container/90 backdrop-blur-sm border border-surface-variant text-on-surface hover:bg-surface-container hover:border-primary shadow-sm inline-flex items-center justify-center transition-colors duration-150"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima foto da Cake10"
                    className="pointer-events-auto w-10 h-10 rounded-full bg-surface-container/90 backdrop-blur-sm border border-surface-variant text-on-surface hover:bg-surface-container hover:border-primary shadow-sm inline-flex items-center justify-center transition-colors duration-150"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-on-surface/80 text-surface-container font-label text-label-sm tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalSlides).padStart(2, '0')}
                </div>
              </div>

              <div className="pt-gutter-md px-1 flex flex-col gap-1 min-h-[76px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  >
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {currentSlide.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      {currentSlide.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-gutter-md pt-gutter-sm border-t border-surface-variant grid grid-cols-4 gap-1.5 sm:gap-gutter-sm">
                {GALLERY_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => goToSlide(index)}
                      aria-label={`Ver foto ${index + 1}: ${slide.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative rounded-sm overflow-hidden aspect-[4/3] border-2 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive
                          ? 'border-primary shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={slide.src}
                        alt={slide.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
