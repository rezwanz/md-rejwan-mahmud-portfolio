import { useId, type CSSProperties } from "react";
import type { SocialLink } from "../data/content";
import { socialBrandMap, socialIconMap } from "../lib/social-icons";

/**
 * Round social icon button. Neutral at rest; on hover/focus the icon, border
 * and a soft glow take on the network's brand colour (Instagram gets its
 * multi-stop gradient painted onto the icon itself).
 */
export default function SocialIconLink({ link }: { link: SocialLink }) {
  const Icon = socialIconMap[link.icon];
  const brand = socialBrandMap[link.icon];
  // useId can contain characters that are awkward inside url(#…) — strip them.
  const gradientId = `social-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const style = {
    "--brand": brand.color,
    "--brand-dark": brand.darkColor,
    "--brand-fill": `url(#${gradientId})`,
  } as CSSProperties;

  return (
    <a
      href={link.href}
      target={link.icon === "mail" ? undefined : "_blank"}
      rel="noreferrer"
      aria-label={link.label}
      style={style}
      className="group relative rounded-full border border-border-light p-2.5 text-text-light/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand) hover:bg-(--brand)/10 hover:text-(--brand) hover:shadow-[0_0_18px_-4px_var(--brand)] focus-visible:border-(--brand) focus-visible:text-(--brand) dark:border-border dark:text-text/70 dark:hover:border-(--brand-dark) dark:hover:bg-(--brand-dark)/10 dark:hover:text-(--brand-dark) dark:hover:shadow-[0_0_18px_-4px_var(--brand-dark)] dark:focus-visible:border-(--brand-dark) dark:focus-visible:text-(--brand-dark)"
    >
      {brand.gradient && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
              {brand.gradient.map((stop, i) => (
                <stop
                  key={stop}
                  offset={`${(i / (brand.gradient!.length - 1)) * 100}%`}
                  stopColor={stop}
                />
              ))}
            </linearGradient>
          </defs>
        </svg>
      )}
      <Icon
        size={18}
        className={
          brand.gradient
            ? "group-hover:fill-(--brand-fill) group-focus-visible:fill-(--brand-fill)"
            : undefined
        }
      />
    </a>
  );
}
