import { useState } from 'react';
import { Palette } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const imageFrame = (
    <div className="relative w-full h-full overflow-hidden bg-[#E9DFCB]">
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1A2E4C]/12 via-[#E9DFCB] to-[#A8432A]/15 text-[#1F1B18]"
        >
          <Palette className="w-7 h-7 text-[#A8432A] mb-2" aria-hidden="true" />
          <p className="font-serif text-sm font-medium max-w-xs">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      )}
    </div>
  );

  if (caption) {
    return (
      <figure className={`m-0 ${containerClassName}`.trim()}>
        {imageFrame}
        <figcaption className="mt-2.5 text-xs text-[#1F1B18]/70 leading-relaxed">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return <div className={containerClassName}>{imageFrame}</div>;
}
