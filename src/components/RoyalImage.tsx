import React, { useEffect, useState } from 'react';

interface RoyalImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: 'high' | 'low' | 'auto';
  lazy?: boolean;
  width?: number;
  height?: number;
  objectPosition?: string;
  onLoadComplete?: () => void;
}

/**
 * Luxury editorial image component enforcing priority hints, fallback resilience,
 * and strict alignment with LCP / below-the-fold performance guidelines.
 */
export const RoyalImage: React.FC<RoyalImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  style,
  priority = 'auto',
  lazy = true,
  width,
  height,
  objectPosition,
  onLoadComplete,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setUsedFallback(false);
  }, [src]);

  const handleError = () => {
    if (!usedFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setUsedFallback(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  // Never pair fetchPriority="high" with loading="lazy"
  const effectiveLoading: 'eager' | 'lazy' =
    priority === 'high' ? 'eager' : lazy ? 'lazy' : 'eager';

  const fetchPriorityAttr =
    priority === 'high' ? 'high' : priority === 'low' ? 'low' : undefined;

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={effectiveLoading}
      decoding={priority === 'high' ? 'sync' : 'async'}
      fetchPriority={fetchPriorityAttr}
      draggable={false}
      onError={handleError}
      onLoad={onLoadComplete}
      style={{
        ...(objectPosition ? { objectPosition } : {}),
        ...style,
      }}
    />
  );
};
