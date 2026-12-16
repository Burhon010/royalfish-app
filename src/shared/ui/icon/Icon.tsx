import type { SVGProps } from "react";

export type IconName = "lock" | "search" | "cart" | "cart-add" | "clock" | "pin" | "pin-sm" | "instagram" | "chevron-right";

type Props = SVGProps<SVGSVGElement> & { name: IconName };

/** Все SVG-иконки сайта в одном месте. */
export function Icon({ name, ...rest }: Props) {
  switch (name) {
    case "lock":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
          <rect x="4" y="11" width="16" height="10" rx="2.5" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      );
    case "cart":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <path d="M3 4h2.2l.7 2.4M6.4 8.4l1.6 7.4a2 2 0 0 0 2 1.6h6.6a2 2 0 0 0 2-1.6l1.3-6.4H6.4Z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="21" r="1.3" fill="currentColor" />
          <circle cx="17" cy="21" r="1.3" fill="currentColor" />
        </svg>
      );
    case "cart-add":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.6 8H6.1" />
          <circle cx="9.5" cy="19.5" r="1.4" />
          <circle cx="17" cy="19.5" r="1.4" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
          <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="2" />
          <path d="M24 14v11l8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
          <path d="M24 44s14-12.7 14-23A14 14 0 1 0 10 21c0 10.3 14 23 14 23Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="21" r="5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "pin-sm":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="9" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.3" cy="6.7" r="1.1" className="dot" />
        </svg>
      );
    case "chevron-right":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
          <path d="M9 5l7 7-7 7" />
        </svg>
      );
  }
}
