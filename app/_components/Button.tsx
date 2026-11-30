import Link from "next/link";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

type Size = "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center rounded-[4px] bg-[#243B32] font-semibold transition-colors duration-200 hover:bg-[#3C594B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E4D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EC] disabled:cursor-not-allowed disabled:opacity-50";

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
  const hasCustomTextColor = className.split(/\s+/).some((token) =>
    token.startsWith("text-") &&
    (/^text-(white|black|transparent|current|inherit)$/.test(token) ||
      /^text-[a-z]+-\d{2,3}$/.test(token) ||
      /^text-\[(?:#[\da-f]+|var\(|rgb\(|hsl\()/i.test(token)),
  );
  const textColorStyle = hasCustomTextColor ? "" : "text-white";
  const customHoverBackground = className.match(/(?:^|\s)hover:bg-\[([^\]]+)\]/)?.[1];
  const buttonStyle = {
    "--button-hover-background": customHoverBackground ?? "#3C594B",
  } as CSSProperties & { "--button-hover-background": string };
  const classes = `button-primary ${baseStyles} ${textColorStyle} ${sizeStyles[size]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link
        href={href}
        className={classes}
        {...linkProps}
        style={{ ...linkProps.style, ...buttonStyle }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...props}
      style={{ ...props.style, ...buttonStyle }}
    >
      {children}
    </button>
  );
}
