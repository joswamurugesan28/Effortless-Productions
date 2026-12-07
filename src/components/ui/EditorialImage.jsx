import './EditorialImage.css';

export function EditorialImage({
  src,
  alt,
  width,
  height,
  aspectRatio,
  interactive = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  return (
    <div
      className={`editorial-frame ${
        interactive ? 'editorial-frame--interactive' : ''
      } ${className}`.trim()}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className={`editorial-frame__img ${imgClassName}`.trim()}
      />
    </div>
  );
}
