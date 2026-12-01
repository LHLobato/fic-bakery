import { useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  ExternalLink,
  Info,
  MessageSquareText,
  Minus,
  NotebookPen,
  Phone,
  Plus,
  PlusCircle,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { WHATSAPP_DISPLAY } from '../config/bakery';
import type { CartItem, CustomerInfo } from '../types/order';
import { formatBRL } from '../utils/currency';
import { EASE_EDITORIAL, shakeError, SPRING_SOFT } from '../utils/motion';
import { extractDigits } from '../utils/phoneMask';
import { buildWhatsAppOrderMessage, buildWhatsAppOrderUrl } from '../utils/whatsappBuilder';
import { AnimatedCounter, AnimatedCurrency } from './ui/AnimatedNumber';
import { WhatsAppIcon } from './ui/BrandIcons';

interface OrderSectionProps {
  cartItems: CartItem[];
  totalItemsCount: number;
  catalogTotal: number;
  customer: CustomerInfo;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onClearCart: () => void;
  onClearCustomerData: () => void;
  onUpdateCustomerField: (field: keyof CustomerInfo, value: string) => void;
}

type OrderMode = 'catalog' | 'text';
type ErrorField = 'name' | 'phone' | 'address' | 'items';
type ValidationErrors = Partial<Record<ErrorField, string>>;

export function OrderSection({
  cartItems,
  totalItemsCount,
  catalogTotal,
  customer,
  onIncrement,
  onDecrement,
  onClearCart,
  onClearCustomerData,
  onUpdateCustomerField,
}: OrderSectionProps) {
  const [orderMode, setOrderMode] = useState<OrderMode>('catalog');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [shakeTick, setShakeTick] = useState(0);
  const [fallbackWhatsAppUrl, setFallbackWhatsAppUrl] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const addressInputRef = useRef<HTMLInputElement>(null);
  const freeTextRef = useRef<HTMLTextAreaElement>(null);
  const itemsCardRef = useRef<HTMLDivElement>(null);

  const hasCatalogItems = cartItems.length > 0;
  const hasFreeText = customer.freeTextOrder.trim().length > 0;
  const hasNotes = customer.notes.trim().length > 0;
  const hasCustomerFields =
    customer.name.trim().length > 0 ||
    customer.phone.trim().length > 0 ||
    customer.address.trim().length > 0 ||
    hasFreeText ||
    hasNotes;

  const livePayload = useMemo(
    () => ({
      customer,
      items: cartItems,
      catalogTotal,
    }),
    [customer, cartItems, catalogTotal],
  );

  const whatsappPreviewText = useMemo(
    () => buildWhatsAppOrderMessage(livePayload),
    [livePayload],
  );

  const clearFieldError = (field: ErrorField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleValidateAndSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFallbackWhatsAppUrl(null);

    const nextErrors: ValidationErrors = {};

    if (customer.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo (mínimo de 2 letras).';
    }

    if (extractDigits(customer.phone).length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }

    if (customer.address.trim().length < 3) {
      nextErrors.address = 'Informe seu endereço para identificação do pedido.';
    }

    if (!hasCatalogItems && !hasFreeText) {
      nextErrors.items =
        'Escolha pelo menos um item do cardápio ou escreva seu pedido por texto.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeTick((prev) => prev + 1);

      if (nextErrors.name && nameInputRef.current) {
        nameInputRef.current.focus();
        nameInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (nextErrors.phone && phoneInputRef.current) {
        phoneInputRef.current.focus();
        phoneInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (nextErrors.address && addressInputRef.current) {
        addressInputRef.current.focus();
        addressInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (nextErrors.items) {
        if (orderMode === 'text' && freeTextRef.current) {
          freeTextRef.current.focus();
        }
        itemsCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      return;
    }

    setErrors({});
    const url = buildWhatsAppOrderUrl(livePayload);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      setFallbackWhatsAppUrl(url);
    }
  };

  const summaryBadgeLabel = useMemo(() => {
    if (hasCatalogItems && hasFreeText) {
      return `${totalItemsCount} ${totalItemsCount === 1 ? 'item' : 'itens'} + texto`;
    }
    if (hasCatalogItems) {
      return totalItemsCount === 1 ? '1 item' : `${totalItemsCount} itens`;
    }
    if (hasFreeText) {
      return 'Pedido por texto';
    }
    return 'Vazio';
  }, [hasCatalogItems, hasFreeText, totalItemsCount]);

  return (
    <section id="fazer-pedido" className="py-gutter-xl lg:py-section border-t border-surface-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
        <div className="mb-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-md">
            Faça seu Pedido para Retirada
          </h2>

          <div className="rounded-lg bg-primary-soft border border-outline px-gutter-md py-gutter-md flex items-start sm:items-center gap-gutter-md">
            <Info className="w-5 h-5 text-on-primary-soft shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p className="font-body text-body-md text-on-primary-soft">
              <strong>Sem pagamento online:</strong> o pagamento é feito apenas na retirada no
              balcão. Seu pedido segue formatado direto para o nosso WhatsApp.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleValidateAndSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
        >
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="bg-surface-container rounded-lg border border-surface-variant p-4 sm:p-gutter-lg shadow-warm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-gutter-md">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Seus dados para retirada
                </h3>

                {hasCustomerFields && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCustomerData();
                      setErrors({});
                      setFallbackWhatsAppUrl(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-on-surface-variant hover:text-error hover:bg-surface-container-low font-label text-label-sm transition-colors duration-150"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Limpar dados</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <motion.div
                  key={`name-${errors.name ? shakeTick : 0}`}
                  variants={shakeError}
                  initial="idle"
                  animate={errors.name && !prefersReducedMotion ? 'shake' : 'idle'}
                  className="sm:col-span-2"
                >
                  <label htmlFor="customer-name" className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">Nome completo</span>
                    <input
                      ref={nameInputRef}
                      id="customer-name"
                      type="text"
                      maxLength={80}
                      autoComplete="name"
                      value={customer.name}
                      onChange={(e) => {
                        onUpdateCustomerField('name', e.target.value);
                        clearFieldError('name');
                      }}
                      placeholder="Ex: Mariana Oliveira"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full rounded-md border bg-[#FFF8FA] px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline-strong focus:outline-none focus:ring-2 transition-colors duration-150 ${
                        errors.name
                          ? 'border-error focus:border-error focus:ring-error/20'
                          : 'border-outline focus:border-primary focus:ring-primary-soft'
                      }`}
                    />
                  </label>
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        id="error-name"
                        role="alert"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="mt-1.5 font-label text-label-sm text-error"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  key={`phone-${errors.phone ? shakeTick : 0}`}
                  variants={shakeError}
                  initial="idle"
                  animate={errors.phone && !prefersReducedMotion ? 'shake' : 'idle'}
                >
                  <label htmlFor="customer-phone" className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">
                      Telefone / WhatsApp
                    </span>
                    <div className="relative flex items-center">
                      <Phone
                        className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        ref={phoneInputRef}
                        id="customer-phone"
                        type="tel"
                        maxLength={16}
                        inputMode="tel"
                        autoComplete="tel"
                        value={customer.phone}
                        onChange={(e) => {
                          onUpdateCustomerField('phone', e.target.value);
                          clearFieldError('phone');
                        }}
                        placeholder="(17) 99279-2552"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`w-full rounded-md border bg-[#FFF8FA] pl-10 pr-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline-strong focus:outline-none focus:ring-2 transition-colors duration-150 tabular-nums ${
                          errors.phone
                            ? 'border-error focus:border-error focus:ring-error/20'
                            : 'border-outline focus:border-primary focus:ring-primary-soft'
                        }`}
                      />
                    </div>
                  </label>
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.p
                        id="error-phone"
                        role="alert"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="mt-1.5 font-label text-label-sm text-error"
                      >
                        {errors.phone}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  key={`address-${errors.address ? shakeTick : 0}`}
                  variants={shakeError}
                  initial="idle"
                  animate={errors.address && !prefersReducedMotion ? 'shake' : 'idle'}
                >
                  <label htmlFor="customer-address" className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">
                      Endereço completo
                    </span>
                    <input
                      ref={addressInputRef}
                      id="customer-address"
                      type="text"
                      maxLength={140}
                      autoComplete="street-address"
                      value={customer.address}
                      onChange={(e) => {
                        onUpdateCustomerField('address', e.target.value);
                        clearFieldError('address');
                      }}
                      placeholder="Rua, número e bairro"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'error-address' : undefined}
                      className={`w-full rounded-md border bg-[#FFF8FA] px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline-strong focus:outline-none focus:ring-2 transition-colors duration-150 ${
                        errors.address
                          ? 'border-error focus:border-error focus:ring-error/20'
                          : 'border-outline focus:border-primary focus:ring-primary-soft'
                      }`}
                    />
                  </label>
                  <AnimatePresence>
                    {errors.address && (
                      <motion.p
                        id="error-address"
                        role="alert"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="mt-1.5 font-label text-label-sm text-error"
                      >
                        {errors.address}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              <div className="mt-gutter-md pt-gutter-sm border-t border-surface-variant flex items-center gap-2 text-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-primary-text shrink-0" aria-hidden="true" />
                <p className="font-body text-label-sm">
                  Seus dados pessoais ficam apenas nesta sessão e não são gravados no aparelho após
                  fechar a página.
                </p>
              </div>
            </div>

            <motion.div
              ref={itemsCardRef}
              key={`items-${errors.items ? shakeTick : 0}`}
              variants={shakeError}
              initial="idle"
              animate={errors.items && !prefersReducedMotion ? 'shake' : 'idle'}
              className={`bg-surface-container rounded-lg border p-4 sm:p-gutter-lg shadow-warm transition-colors duration-150 ${
                errors.items ? 'border-error' : 'border-surface-variant'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-sm text-on-surface">Itens do pedido</h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                    Use o cardápio, escreva livremente ou combine os dois formatos no mesmo pedido.
                  </p>
                </div>

                {hasCatalogItems && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-on-surface-variant hover:text-error hover:bg-surface-container-low font-label text-label-sm transition-colors duration-150"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Limpar itens</span>
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Modo de pedido"
                className="grid grid-cols-1 sm:inline-flex w-full sm:w-auto p-1 rounded-md bg-surface-variant gap-1 mb-gutter-lg"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-mode-catalog"
                  aria-selected={orderMode === 'catalog'}
                  aria-controls="panel-mode-catalog"
                  onClick={() => setOrderMode('catalog')}
                  className={`relative w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-gutter-sm px-4 py-2.5 sm:py-2 rounded-sm font-label text-label-md transition-colors duration-150 ${
                    orderMode === 'catalog'
                      ? 'text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {orderMode === 'catalog' && (
                    <motion.span
                      layoutId="orderModeTab"
                      transition={SPRING_SOFT}
                      className="absolute inset-0 rounded-sm bg-surface-container shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <BookOpen className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">Montar pelo Cardápio</span>
                  {totalItemsCount > 0 && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft text-label-sm tabular-nums">
                      {totalItemsCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-mode-text"
                  aria-selected={orderMode === 'text'}
                  aria-controls="panel-mode-text"
                  onClick={() => setOrderMode('text')}
                  className={`relative w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-gutter-sm px-4 py-2.5 sm:py-2 rounded-sm font-label text-label-md transition-colors duration-150 ${
                    orderMode === 'text'
                      ? 'text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {orderMode === 'text' && (
                    <motion.span
                      layoutId="orderModeTab"
                      transition={SPRING_SOFT}
                      className="absolute inset-0 rounded-sm bg-surface-container shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <NotebookPen className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">Escrever Pedido por Texto</span>
                  {hasFreeText && (
                    <span
                      aria-label="Texto preenchido"
                      className="relative z-10 w-2 h-2 rounded-full bg-primary"
                    />
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {orderMode === 'catalog' ? (
                  <motion.div
                    key="panel-catalog"
                    id="panel-mode-catalog"
                    role="tabpanel"
                    aria-labelledby="tab-mode-catalog"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="flex flex-col gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <AnimatePresence initial={false}>
                        {cartItems.length === 0 ? (
                          <motion.div
                            key="empty-catalog"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="rounded-md bg-surface-container-low border border-surface-variant p-gutter-md text-center"
                          >
                            <p className="font-body text-body-md text-on-surface-variant">
                              Nenhum produto selecionado no cardápio ainda.
                            </p>
                          </motion.div>
                        ) : (
                          cartItems.map(({ product, quantity }) => {
                            const subtotal = product.price * quantity;
                            return (
                              <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
                                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-md p-3.5 sm:p-gutter-md rounded-md bg-surface-container-low border border-surface-variant overflow-hidden"
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="font-title text-title-md text-on-surface">
                                    {product.name}
                                  </p>
                                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                                    {formatBRL(product.price)} / {product.unit} • Subtotal:{' '}
                                    <strong className="text-on-surface">
                                      {formatBRL(subtotal)}
                                    </strong>
                                  </p>
                                </div>

                                <div className="inline-flex items-center gap-1 rounded-full bg-surface-container border border-surface-variant p-1 shrink-0">
                                  <motion.button
                                    type="button"
                                    whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                                    onClick={() => {
                                      onDecrement(product.id);
                                      clearFieldError('items');
                                    }}
                                    aria-label={`Diminuir ${product.name}`}
                                    className="w-8 h-8 sm:w-7 sm:h-7 inline-flex items-center justify-center rounded-full bg-surface-container-low text-on-surface hover:bg-surface-variant transition-colors duration-150"
                                  >
                                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </motion.button>

                                  <AnimatedCounter
                                    value={quantity}
                                    className="w-7 text-center font-label text-label-md text-on-surface"
                                  />

                                  <motion.button
                                    type="button"
                                    whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                                    onClick={() => {
                                      onIncrement(product.id);
                                      clearFieldError('items');
                                    }}
                                    aria-label={`Aumentar ${product.name}`}
                                    className="w-8 h-8 sm:w-7 sm:h-7 inline-flex items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary-hover transition-colors duration-150"
                                  >
                                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </motion.button>
                                </div>
                              </motion.div>
                            );
                          })
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-sm">
                      <a
                        href="#cardapio"
                        className="inline-flex items-center gap-gutter-sm px-4 py-2 rounded-full bg-surface-container-low text-on-surface border border-surface-variant hover:border-primary font-label text-label-md transition-colors duration-150"
                      >
                        <PlusCircle className="w-4 h-4 text-primary-text" aria-hidden="true" />
                        <span>Adicionar mais produtos do cardápio</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setOrderMode('text')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-primary-text hover:bg-primary-soft/60 font-label text-label-md transition-colors duration-150"
                      >
                        <span>
                          {hasFreeText
                            ? 'Editar itens extras por texto'
                            : 'Ou acrescentar algo por texto'}
                        </span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="panel-text"
                    id="panel-mode-text"
                    role="tabpanel"
                    aria-labelledby="tab-mode-text"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="flex flex-col gap-gutter-sm"
                  >
                    <label
                      htmlFor="freeform-order"
                      className="font-label text-label-md text-on-surface"
                    >
                      Digite os produtos e quantidades desejadas
                    </label>
                    <textarea
                      ref={freeTextRef}
                      id="freeform-order"
                      rows={5}
                      maxLength={500}
                      value={customer.freeTextOrder}
                      onChange={(e) => {
                        onUpdateCustomerField('freeTextOrder', e.target.value);
                        clearFieldError('items');
                      }}
                      placeholder="Ex: 4 croissants de 4 queijos, 1 bolo Tampinha de morango, 6 rabanadas tradicionais, 10 pães franceses..."
                      className="w-full rounded-md border border-outline bg-[#FFF8FA] px-gutter-md py-gutter-md text-body-md text-on-surface placeholder:text-outline-strong focus:border-primary focus:ring-2 focus:ring-primary-soft focus:outline-none transition-colors duration-150"
                    />
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Nossa equipe confirma a disponibilidade e o valor dos itens avulsos
                      diretamente pelo WhatsApp.
                      {hasCatalogItems &&
                        ` Seus ${totalItemsCount} itens do cardápio continuam incluídos no pedido.`}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {errors.items && (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="mt-gutter-md font-label text-label-sm text-error"
                  >
                    {errors.items}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="mt-gutter-lg pt-gutter-lg border-t border-surface-variant">
                <label htmlFor="order-notes" className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    Observações / Horário previsto para retirada (opcional)
                  </span>
                  <input
                    id="order-notes"
                    type="text"
                    maxLength={200}
                    value={customer.notes}
                    onChange={(e) => onUpdateCustomerField('notes', e.target.value)}
                    placeholder="Ex: Retiro às 17h30, bolo de cenoura com bastante calda"
                    className="w-full rounded-md border border-outline bg-[#FFF8FA] px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline-strong focus:border-primary focus:ring-2 focus:ring-primary-soft focus:outline-none transition-colors duration-150"
                  />
                </label>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-surface-container rounded-lg border border-surface-variant p-4 sm:p-gutter-lg shadow-warm flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-surface-variant pb-gutter-md">
                <h3 className="font-headline text-headline-sm text-on-surface">Resumo do Pedido</h3>
                <span className="px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm tabular-nums">
                  {summaryBadgeLabel}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {!hasCatalogItems && !hasFreeText ? (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Selecione itens no cardápio acima ou escreva seu pedido por texto para montar o
                    resumo.
                  </p>
                ) : (
                  <>
                    {hasCatalogItems && (
                      <div className="flex flex-col gap-1.5">
                        {cartItems.map(({ product, quantity }) => (
                          <div
                            key={product.id}
                            className="flex items-center justify-between gap-gutter-sm font-body text-body-sm"
                          >
                            <span className="text-on-surface">
                              {quantity}x {product.name}
                            </span>
                            <span className="font-semibold text-on-surface tabular-nums shrink-0">
                              {formatBRL(product.price * quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {hasFreeText && (
                      <div
                        className={`${
                          hasCatalogItems ? 'pt-gutter-sm mt-1 border-t border-surface-variant' : ''
                        }`}
                      >
                        <p className="font-label text-label-sm text-on-surface-variant mb-1">
                          Itens por texto
                        </p>
                        <p className="font-body text-body-sm text-on-surface whitespace-pre-line">
                          {customer.freeTextOrder.trim()}
                        </p>
                      </div>
                    )}

                    {hasNotes && (
                      <div className="pt-gutter-sm mt-1 border-t border-surface-variant">
                        <p className="font-label text-label-sm text-on-surface-variant mb-0.5">
                          Observações
                        </p>
                        <p className="font-body text-body-sm text-on-surface">
                          {customer.notes.trim()}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>

              {hasCatalogItems && (
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-surface-variant">
                  <span className="font-title text-title-md text-on-surface">
                    Total estimado (pagar na retirada)
                  </span>
                  <AnimatedCurrency
                    value={catalogTotal}
                    formatted={formatBRL(catalogTotal)}
                    className="font-headline text-headline-md text-primary-text"
                  />
                </div>
              )}

              <div className="rounded-md bg-surface-container-low border border-surface-variant p-gutter-md">
                <div className="flex items-center gap-gutter-xs mb-gutter-sm">
                  <MessageSquareText
                    className="w-4 h-4 text-on-surface-variant"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Prévia da mensagem no WhatsApp
                  </span>
                </div>
                <motion.pre
                  key={`${hasCatalogItems}-${hasFreeText}-${hasNotes}`}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="font-body text-body-sm text-on-surface whitespace-pre-wrap break-words leading-relaxed"
                >
                  {whatsappPreviewText}
                </motion.pre>
              </div>

              <motion.button
                type="submit"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="btn-sheen w-full inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-6 py-3.5 sm:py-4 rounded-full bg-whatsapp text-on-whatsapp hover:brightness-95 transition-all duration-150 text-center font-label text-label-md sm:text-label-lg shadow-warm cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Enviar Pedido no WhatsApp ({WHATSAPP_DISPLAY})</span>
              </motion.button>

              {fallbackWhatsAppUrl && (
                <div
                  role="status"
                  className="rounded-md bg-primary-soft border border-outline p-3 flex flex-col gap-1.5 text-center"
                >
                  <p className="font-body text-body-sm text-on-primary-soft">
                    Seu navegador bloqueou a abertura automática da nova aba. Clique abaixo para
                    abrir o WhatsApp:
                  </p>
                  <a
                    href={fallbackWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-label text-label-md text-primary-text underline"
                  >
                    <span>Abrir conversa no WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
