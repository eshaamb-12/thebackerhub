"use client";

import Link from "next/link";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
  items?: { label: string; href: string }[];
};

const nav: NavItem[] = [
  {
    label: "Services",
    href: "#services",
    items: [
      { label: "Campaign strategy", href: "#services" },
      { label: "Marketing", href: "#services" },
      { label: "Launch management", href: "#services" },
      { label: "Scaling", href: "#services" },
    ],
  },
  { label: "Projects", href: "#projects" },
  {
    label: "About",
    href: "#about",
    items: [
      { label: "Our story", href: "#about" },
      { label: "Team", href: "#about" },
      { label: "Careers", href: "#about" },
    ],
  },
  {
    label: "Resources",
    href: "#resources",
    items: [
      { label: "Blog", href: "#resources" },
      { label: "Guides", href: "#resources" },
      { label: "FAQ", href: "#resources" },
    ],
  },
];

function LogoMark() {
  return (
    <span className="flex items-center gap-2">
      <svg
        viewBox="0 0 32 32"
        className="size-6"
        aria-hidden="true"
      >
        <g fill="#F5B400">
          <rect x="14.2" y="1" width="3.6" height="30" rx="1.8" />
          <rect
            x="14.2"
            y="1"
            width="3.6"
            height="30"
            rx="1.8"
            transform="rotate(45 16 16)"
          />
          <rect
            x="14.2"
            y="1"
            width="3.6"
            height="30"
            rx="1.8"
            transform="rotate(90 16 16)"
          />
          <rect
            x="14.2"
            y="1"
            width="3.6"
            height="30"
            rx="1.8"
            transform="rotate(135 16 16)"
          />
        </g>
      </svg>
      <span className="text-[22px] font-bold tracking-tight text-neutral-950">
        TCF
      </span>
    </span>
  );
}

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M2.2 4.2 6 8l3.8-3.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path
        d="M4 12 12 4M6.5 4H12v5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="#apply"
      className={`inline-flex items-center gap-3 rounded-full border border-neutral-300 bg-white py-1 pl-5 pr-1 text-[15px] font-medium text-neutral-950 transition-colors hover:border-neutral-400 ${className}`}
    >
      Apply Now
      <span className="grid size-9 place-items-center rounded-full bg-[#F5B400] text-neutral-950">
        <ArrowIcon />
      </span>
    </Link>
  );
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="TCF home">
          <LogoMark />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.items && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              {item.items ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-neutral-950"
                  aria-expanded={openMenu === item.label}
                  onClick={() =>
                    setOpenMenu((current) =>
                      current === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <Chevron open={openMenu === item.label} />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="text-[15px] font-medium text-neutral-950"
                >
                  {item.label}
                </Link>
              )}

              {item.items && openMenu === item.label ? (
                <div className="absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-3">
                  <div className="rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                    {item.items.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                        onClick={() => setOpenMenu(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          <ApplyButton />
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-neutral-200 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-px bg-neutral-950 transition ${mobileOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px bg-neutral-950 transition ${mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {mobileOpen ? (
        <nav
          className="border-t border-neutral-100 bg-white px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-neutral-100 py-1">
                {item.items ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-[15px] font-medium"
                      aria-expanded={openMenu === item.label}
                      onClick={() =>
                        setOpenMenu((current) =>
                          current === item.label ? null : item.label,
                        )
                      }
                    >
                      {item.label}
                      <Chevron open={openMenu === item.label} />
                    </button>
                    {openMenu === item.label ? (
                      <div className="flex flex-col pb-3 pl-3">
                        {item.items.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="py-2 text-sm text-neutral-600"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-3 text-[15px] font-medium"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4">
              <ApplyButton />
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
