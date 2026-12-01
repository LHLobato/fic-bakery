import { useState } from 'react';

interface IconProps {
  className?: string;
}

export function Cake10LogoMark({ className = 'w-10 h-10' }: IconProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`rounded-full bg-[#F2A8C2] p-0.5 inline-flex items-center justify-center shrink-0 ring-1 ring-outline ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
          <circle cx="18" cy="18" r="14" fill="#FAF3E8" stroke="#5A1C26" strokeWidth="1.5" />
          <path d="M12 22h12v-3H12v3Zm1.5-3h9v-2.6h-9V19Zm2-2.6h5V14h-5v2.4Z" fill="#6E2233" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src="/images/cake10/cake10-logo.jpg"
      alt="Logo oficial Cake10 Padaria e Confeitaria"
      onError={() => setImgFailed(true)}
      className={`rounded-full object-cover shrink-0 ring-1 ring-accent-rose/70 ${className}`}
    />
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.42-5.21-4.63-.15-.2-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.24.59.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.63.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.78.84 2.09.99.3.15.51.23.58.36.08.13.08.76-.16 1.44z" />
    </svg>
  );
}
