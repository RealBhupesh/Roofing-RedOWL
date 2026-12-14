import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex min-h-13 items-center justify-center rounded-lg px-6 text-center font-[550] leading-tight transition-[background-color,border-color,color,box-shadow,translate] duration-250 ease-(--out) hover:-translate-y-px active:translate-y-0 disabled:cursor-wait disabled:opacity-70";
const tones = {
  accent: "bg-rust text-white shadow-[inset_0_1px_0_rgb(255_255_255/.22),0_1px_2px_rgb(90_32_16/.3),0_10px_22px_-10px_rgb(167_74_46/.75)] hover:bg-[color-mix(in_srgb,var(--color-rust)_88%,black)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/.22),0_2px_4px_rgb(90_32_16/.3),0_18px_32px_-12px_rgb(167_74_46/.8)]",
  dark: "bg-forest text-white shadow-[inset_0_1px_0_rgb(255_255_255/.16),0_8px_18px_-10px_rgb(13_36_30/.8)] hover:bg-night",
  light: "bg-limestone text-forest hover:bg-white",
  outline: "border border-forest/30 bg-white text-forest hover:border-forest hover:bg-forest hover:text-white",
};
type Tone = keyof typeof tones;

export function ButtonLink({ tone = "accent", className = "", ...props }: ComponentProps<typeof Link> & { tone?: Tone; children: ReactNode }) {
  return <Link className={`${base} ${tones[tone]} ${className}`} {...props} />;
}

export function Button({ tone = "accent", className = "", type = "button", ...props }: ComponentProps<"button"> & { tone?: Tone }) {
  return <button type={type} className={`${base} ${tones[tone]} ${className}`} {...props} />;
}
