import type { MouseEvent } from "react";

export function handleSectionLinkClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;

  event.preventDefault();
  const hash = `#${id}`;
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  const bounds = section.getBoundingClientRect();
  const targetScrollY = window.scrollY + bounds.top + bounds.height / 2 - window.innerHeight / 2;
  const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
  window.scrollTo({
    top: Math.max(0, Math.min(maxScrollY, targetScrollY)),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}
