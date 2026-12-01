interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  caption?: string;
}

export function EditorialImage({
  containerClassName = '',
  caption,
}: EditorialImageProps) {
  return (
    <figure className={`m-0 ${containerClassName}`.trim()}>
      <div aria-hidden="true" className="relative w-full h-full min-h-[200px] overflow-hidden bg-[#E7DEC9]" />
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#272522]/70 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
