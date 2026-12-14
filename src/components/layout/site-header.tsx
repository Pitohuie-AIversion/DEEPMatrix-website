"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isNavigationActive, navigationItems } from "@/data/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    queueMicrotask(() => setMobileOpen(false));
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          event.preventDefault();
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="site-shell site-header__inner">
        <Link aria-label="DeepMatrix home" className="brand-link" href="/">
          <span aria-hidden="true" className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-wordmark">DEEPMATRIX</span>
        </Link>

        <button
          aria-controls="mobile-main-navigation"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-button"
          onClick={() => setMobileOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`site-nav${mobileOpen ? " site-nav--open" : ""}`}
          id="mobile-main-navigation"
        >
          {navigationItems.map((item, index) => {
            const active = isNavigationActive(pathname, item.href);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className="nav-link"
                href={item.href}
                key={item.href}
                onClick={() => setMobileOpen(false)}
                ref={index === 0 ? firstMobileLinkRef : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
