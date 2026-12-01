import { useState } from 'react';
import { Coffee, Croissant, UtensilsCrossed } from 'lucide-react';
import type { ProductCategory } from '../../types/order';

interface ProductImageProps {
  src: string;
  alt: string;
  category?: ProductCategory;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ProductImage({
  src,
  alt,
  category,
  className = '',
  loading = 'lazy',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const FallbackIcon =
      category === 'Cafeteria & Lanches'
        ? Coffee
        : category === 'Frios & Mercearia'
          ? UtensilsCrossed
          : Croissant;

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-primary-soft/60 to-surface-variant text-primary-text ${className}`}
      >
        <FallbackIcon className="w-8 h-8 opacity-80" strokeWidth={1.6} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
