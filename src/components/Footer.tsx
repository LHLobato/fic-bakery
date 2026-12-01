import {
  ADDRESS_SHORT,
  BAKERY_FULL_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LANDLINE_DISPLAY,
  PAYMENT_NOTICE,
  WHATSAPP_DISPLAY,
} from '../config/bakery';
import { Cake10LogoMark, InstagramIcon } from './ui/BrandIcons';

export function Footer() {
  return (
    <footer className="bg-[#F7D4E2] border-t border-outline py-gutter-xl pb-24">
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex items-start sm:items-center gap-gutter-md">
          <Cake10LogoMark className="w-11 h-11" />
          <div>
            <p className="font-headline text-headline-sm text-on-surface">{BAKERY_FULL_NAME}</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              {PAYMENT_NOTICE} • {ADDRESS_SHORT} • {WHATSAPP_DISPLAY} / {LANDLINE_DISPLAY}
            </p>
          </div>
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
            A Cake10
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
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-primary-text hover:text-primary-hover transition-colors duration-150"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{INSTAGRAM_HANDLE}</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
