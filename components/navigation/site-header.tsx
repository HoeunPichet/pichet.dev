"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/content/chapters";
import { Wordmark } from "@/components/ui/monogram";
import { MotionToggle, ThemeToggle } from "./preference-controls";

/**
 * Minimal cinematic navigation. Every link is a plain anchor to a chapter on
 * the home page, so it works without JS, with the back button and from
 * case-study pages ("/#work").
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a,button"));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (!firstEl || !lastEl) return;
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex h-[var(--nav-h)] items-center justify-between gap-6 bg-gradient-to-b from-[var(--scrim)] to-transparent px-[var(--gutter)]">
        <Link href="/#top" className="text-fg" aria-label="Pichet — back to the beginning">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} className="meta link-underline hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MotionToggle />
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="border-line inline-flex size-10 items-center justify-center rounded-full border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            data-testid="menu-button"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="section-pad bg-bg fixed inset-x-0 top-[var(--nav-h)] bottom-0 md:hidden"
      >
        <nav aria-label="Mobile">
          <ol className="border-line flex flex-col border-t pt-6">
            {navItems.map((item, i) => (
              <li key={item.id} className="border-line border-b">
                <Link
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="font-display text-step-3 flex items-baseline justify-between py-5"
                >
                  {item.label}
                  <span className="meta">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  );
}
