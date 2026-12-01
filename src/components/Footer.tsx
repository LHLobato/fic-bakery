import { ADDRESS_SHORT, BAKERY_NAME, PAYMENT_NOTICE, WHATSAPP_DISPLAY } from '../config/bakery';

export function Footer() {
  return (
    <footer className="bg-surface-container border-t border-surface-variant py-gutter-xl pb-24">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div>
          <p className="font-headline text-headline-sm text-on-surface">{BAKERY_NAME}</p>
          <p className="font-body text-body-sm text-on-surface-variant mt-1">
            {PAYMENT_NOTICE} • {ADDRESS_SHORT} • {WHATSAPP_DISPLAY}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-gutter-lg">
          <a
            href="#inicio"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-text transition-colors duration-150"
          >
            Início
          </a>
          <a
            href="#sobre"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-text transition-colors duration-150"
          >
            A Padaria
          </a>
          <a
            href="#cardapio"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-text transition-colors duration-150"
          >
            Cardápio
          </a>
          <a
            href="#fazer-pedido"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-text transition-colors duration-150"
          >
            Fazer Pedido
          </a>
          <a
            href="#onde-estamos"
            className="font-label text-label-md text-on-surface-variant hover:text-primary-text transition-colors duration-150"
          >
            Onde Estamos
          </a>
        </nav>
      </div>
    </footer>
  );
}
