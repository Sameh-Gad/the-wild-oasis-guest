"use client";

import { useState } from "react";

type Props = {
  children: string;
};

export default function TextExpander({ children }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  const words = children.trim().split(/\s+/).filter(Boolean);

  if (words.length <= 40) {
    return <>{children}</>;
  }

  const displayText = isExpanded
    ? children
    : `${words.slice(0, 40).join(" ")}...`;

  return (
    <>
      <span>{displayText}</span>
      <button
        type="button"
        aria-expanded={isExpanded}
        className="ml-2 border-b border-[var(--color-terracotta)] font-semibold text-[var(--color-forest)] underline-offset-4 transition-colors hover:text-[var(--color-olive)]"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {isExpanded ? "Show less" : "Show more"}
      </button>
    </>
  );
}
