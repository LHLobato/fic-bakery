import { useState } from 'react';
import { CakeSlice, Coffee, Croissant } from 'lucide-react';
import type { ProductCategory } from '../../types/order';

interface ProductImageProps {
  src: string;
  alt: string;
  category?: ProductCategory;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

export function ProductImage({
  src,
  alt,
  category,
  className = '',
  objectPosition,
  loading = 'lazy',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const FallbackIcon =
      category === 'Salgados & Cafeteria'
        ? Coffee
        : category === 'Bolos & Tortas' || category === 'Doces & Confeitaria'
          ? CakeSlice
          : Croissant;

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-primary-soft/70 to-surface-variant text-primary-text ${className}`}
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
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
