import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Minus, Plus } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import type { ProductCategory } from '../types/order';
import { formatBRL } from '../utils/currency';
import { EASE_EDITORIAL, SPRING_SOFT } from '../utils/motion';
import { AnimatedCounter } from './ui/AnimatedNumber';
import { ProductImage } from './ui/ProductImage';
import { Reveal } from './ui/Reveal';

interface MenuSectionProps {
  quantities: Record<string, number>;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
}

type CategoryFilter = 'Todos' | ProductCategory;

const FILTER_TABS: CategoryFilter[] = ['Todos', ...PRODUCT_CATEGORIES];

export function MenuSection({ quantities, onIncrement, onDecrement }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todos');
  const prefersReducedMotion = useReducedMotion();

  const filteredProducts =
    activeCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <section
      id="cardapio"
      className="py-gutter-xl lg:py-section border-t border-surface-variant bg-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
              Nosso Cardápio e Vitrine
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Escolha seus itens favoritos abaixo e ajuste as quantidades direto no card. Valores
              referenciais confirmados no atendimento.
            </p>
          </div>

          <a
            href="#fazer-pedido"
            className="font-label text-label-md text-primary-text hover:text-on-primary-soft inline-flex items-center gap-1.5 transition-colors duration-150 shrink-0"
          >
            <span>Ir para o resumo do pedido</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mb-gutter-xl overflow-x-auto no-scrollbar pb-1">
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="inline-flex sm:flex sm:flex-wrap items-center gap-gutter-sm min-w-max sm:min-w-0"
          >
            {FILTER_TABS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-5 py-2.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap border ${
                    isSelected
                      ? 'text-on-primary border-primary'
                      : 'bg-surface-container text-on-surface-variant border-surface-variant hover:bg-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeMenuCategory"
                      transition={SPRING_SOFT}
                      className="absolute inset-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const qty = quantities[product.id] || 0;
              const isActive = qty > 0;

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className={`group rounded-lg border p-3.5 sm:p-gutter-md shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-gutter-md h-full ${
                    isActive
                      ? 'border-primary bg-[#FDE2EC]'
                      : 'border-surface-variant bg-surface-container'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative rounded-md overflow-hidden bg-surface-container-low">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        objectPosition={product.imagePosition}
                        className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-surface-container/90 backdrop-blur-sm border border-surface-variant font-label text-label-sm text-on-surface-variant">
                        {product.unit}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-title text-title-lg text-on-surface">{product.name}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant mt-1">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <footer className="pt-gutter-sm border-t border-surface-variant flex items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col">
                      <span className="font-title text-title-lg text-primary-text tabular-nums">
                        {formatBRL(product.price)}
                      </span>
                      {isActive && (
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          Subtotal: {formatBRL(product.price * qty)}
                        </span>
                      )}
                    </div>

                    <div
                      role="group"
                      aria-label={`Quantidade de ${product.name}`}
                      className="inline-flex items-center gap-1 rounded-full bg-surface-container-low border border-surface-variant p-1"
                    >
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                        onClick={() => onDecrement(product.id)}
                        disabled={qty === 0}
                        aria-label={`Diminuir ${product.name}`}
                        className="w-9 h-9 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-surface-variant hover:bg-surface-variant disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </motion.button>

                      <AnimatedCounter
                        value={qty}
                        className="w-8 text-center font-label text-label-lg text-on-surface"
                      />

                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                        onClick={() => onIncrement(product.id)}
                        aria-label={`Aumentar ${product.name}`}
                        className="w-9 h-9 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary-hover transition-colors duration-150"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </footer>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
