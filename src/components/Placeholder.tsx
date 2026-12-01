import Image from "next/image";

type Props = {
  src: string | null;
  alt: string;
  hint: string; // where the real file should go
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Shows the real image once `src` is set in src/lib/data.ts.
 * Until then, a hatched frame that says exactly which file to add.
 */
export default function Placeholder({ src, alt, hint, className = "", sizes, priority }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 768px) 50vw, 100vw"}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder)`}
      className={`hatch relative flex items-end overflow-hidden ${className}`}
    >
      <div className="absolute inset-3 rounded-[inherit] border border-current/25" />
      <p className="relative m-5 max-w-[24ch] text-sm leading-snug opacity-70">
        {alt}
        <span className="block opacity-70">Add {hint}</span>
      </p>
    </div>
  );
}
