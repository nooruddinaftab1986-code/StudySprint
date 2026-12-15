/** Shared Tailwind class strings so every screen looks the same (NFR4). */

const base =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const buttonPrimary = `${base} bg-accent text-white hover:bg-accent-strong`;

export const buttonSecondary = `${base} border-2 border-accent bg-stock text-accent hover:bg-paper`;

export const field =
  "w-full rounded-md border border-field-border bg-stock px-3 py-2.5 text-base text-ink placeholder:text-muted aria-[invalid=true]:border-danger";

export const fieldError = "text-sm font-bold text-danger";

export const quietLink =
  "inline-flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-ink";

export const pageTitle = "text-[2.5rem] leading-tight font-bold tracking-tight break-words";
