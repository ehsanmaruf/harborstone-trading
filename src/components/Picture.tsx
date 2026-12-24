import images from "@/generated/images.json";

export type ImageName = keyof typeof images;

type PictureProps = {
  name: ImageName;
  alt: string;
  /** Rendered width hint for the browser, e.g. "(min-width: 768px) 33vw, 100vw" */
  sizes: string;
  /** Mark the LCP image: eager load + high fetch priority */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** object-position: which part of a cropped photo to keep */
  focus?: string;
};

/**
 * Responsive <picture> backed by build-time AVIF/WebP variants
 * (see scripts/optimize-images.mjs). Width/height prevent layout shift and a
 * tiny blurred preview is painted until the real image arrives.
 */
export function Picture({ name, alt, sizes, priority = false, className, imgClassName, focus }: PictureProps) {
  const img = images[name];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={img.avif} sizes={sizes} />
      <source type="image/webp" srcSet={img.webp} sizes={sizes} />
      <img
        src={img.fallback}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
        style={{ backgroundImage: `url(${img.blurDataURL})`, backgroundSize: "cover", objectPosition: focus }}
      />
    </picture>
  );
}
