import Image from "next/image";

type CabinPhotoProps = {
  src: string;
  name: string;
  sizes: string;
  className?: string;
};

export default function CabinPhoto({
  src,
  name,
  sizes,
  className = "",
}: CabinPhotoProps) {
  if (!src.trim()) {
    return (
      <div
        role="img"
        aria-label={`Cabin photography unavailable for ${name}`}
        className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(145deg,var(--color-sand),var(--color-ivory)_55%,#d8d8c8)] px-5 text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-olive)]">
          Cabin photography unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`Cabin ${name}`}
      fill
      sizes={sizes}
      className={className}
    />
  );
}
