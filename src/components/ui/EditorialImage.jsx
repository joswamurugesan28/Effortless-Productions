import './EditorialImage.css';

export function EditorialImage({
  src,
  alt,
  width,
  height,
  aspectRatio,
  objectPosition = 'center center',
  monochrome = false,
  interactive = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  return (
    <div
      className={`editorial-frame ${
        interactive ? 'editorial-frame--interactive' : ''
      } ${monochrome ? 'editorial-frame--monochrome' : ''} ${className}`.trim()}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        style={{ objectPosition }}
        className={`editorial-frame__img ${imgClassName}`.trim()}
      />
    </div>
  );
}
