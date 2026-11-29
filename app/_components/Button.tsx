import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Size = "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center rounded-md bg-amber-400 font-semibold text-slate-950 transition-colors hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50";

const sizeStyles: Record<Size, string> = {
  md: "px-5 py-2.5 text-base",
  lg: "px-6 py-4 text-lg sm:px-8 sm:py-5 sm:text-xl",
};

type ButtonAsLink = {
  href: string;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

type ButtonAsNative = {
  href?: undefined;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = ButtonAsLink | ButtonAsNative;

/** Shared primary CTA button that renders as a Next.js Link when `href` is provided. */
export default function Button({
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${sizeStyles[size]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
