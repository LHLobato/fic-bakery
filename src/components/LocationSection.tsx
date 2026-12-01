import { MapPin } from 'lucide-react';
import {
  ADDRESS_REFERENCE,
  ADDRESS_SHORT,
  BAKERY_FULL_NAME,
  HOURS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LANDLINE_DISPLAY,
  LANDLINE_TEL,
  MAPS_DIRECT_URL,
  MAPS_EMBED_URL,
  WHATSAPP_DISPLAY,
} from '../config/bakery';
import { buildWhatsAppUrl } from '../utils/whatsappBuilder';
import { InstagramIcon, WhatsAppIcon } from './ui/BrandIcons';
import { Reveal } from './ui/Reveal';

export function LocationSection() {
  const whatsappInfoHref = buildWhatsAppUrl(
    'Olá! Gostaria de informações sobre a Cake10 Padaria e Confeitaria.',
  );

  return (
    <section
      id="onde-estamos"
      className="py-gutter-xl lg:py-section border-t border-surface-variant bg-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-lg">
        <Reveal className="mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
            Onde Estamos
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Passe para tomar um café no Jardim América ou retire sua encomenda direto no balcão.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <Reveal delay={0} className="lg:col-span-5">
            <article className="h-full bg-surface-container text-on-surface-container rounded-lg border border-surface-variant p-gutter-lg shadow-warm flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-lg">
                <div>
                  <p className="font-label text-label-sm text-primary-text uppercase tracking-wider mb-1">
                    Endereço
                  </p>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {ADDRESS_SHORT}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    {ADDRESS_REFERENCE}
                  </p>
                </div>

                <div className="pt-gutter-md border-t border-surface-variant">
                  <p className="font-label text-label-sm text-primary-text uppercase tracking-wider mb-2">
                    Horários de Funcionamento
                  </p>
                  <div className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface">
                    <div className="flex justify-between gap-gutter-md">
                      <span className="text-on-surface-variant">{HOURS.weekdaysLabel}</span>
                      <span className="font-semibold tabular-nums">{HOURS.weekdaysTime}</span>
                    </div>
                    <div className="flex justify-between gap-gutter-md">
                      <span className="text-on-surface-variant">{HOURS.sundayLabel}</span>
                      <span className="font-semibold tabular-nums">{HOURS.sundayTime}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-gutter-md border-t border-surface-variant flex flex-col gap-2">
                  <p className="font-label text-label-sm text-primary-text uppercase tracking-wider">
                    Telefones & Instagram
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-title text-title-md text-on-surface tabular-nums">
                      WhatsApp: {WHATSAPP_DISPLAY}
                    </p>
                    <a
                      href={`tel:${LANDLINE_TEL}`}
                      className="font-body text-body-sm text-on-surface-variant hover:text-primary-text tabular-nums transition-colors duration-150"
                    >
                      Fixo: {LANDLINE_DISPLAY}
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-primary-text hover:text-primary-hover mt-1 transition-colors duration-150"
                    >
                      <InstagramIcon className="w-4 h-4 shrink-0" />
                      <span>{INSTAGRAM_HANDLE}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm">
                <a
                  href={MAPS_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded-full bg-surface-container text-on-surface border border-outline-strong hover:bg-surface-variant font-label text-label-md transition-colors duration-150"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Abrir no Google Maps</span>
                </a>

                <a
                  href={whatsappInfoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded-full bg-whatsapp text-on-whatsapp hover:opacity-90 font-label text-label-md transition-opacity duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="h-full min-h-[300px] sm:min-h-[360px] rounded-lg border border-surface-variant bg-surface-container p-gutter-sm shadow-warm hover:shadow-warm-lg transition-shadow duration-300 flex flex-col gap-gutter-sm">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] rounded-md overflow-hidden bg-surface-container-low border border-surface-variant">
                <iframe
                  title={`Mapa de localização da ${BAKERY_FULL_NAME}`}
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] border-0"
                  allowFullScreen
                />
              </div>

              <div className="px-gutter-sm py-1 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-title text-title-md text-on-surface">{BAKERY_FULL_NAME}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {ADDRESS_SHORT} • São José do Rio Preto - SP
                  </p>
                </div>
                <a
                  href={MAPS_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm hover:bg-primary hover:text-on-primary transition-colors duration-150 shrink-0"
                >
                  Ver rotas
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
