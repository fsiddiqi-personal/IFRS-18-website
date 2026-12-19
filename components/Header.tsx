"use client"; // runs in the browser so it can tell which page is open

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Small line icons shown above each menu label.
const icons: Record<string, ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  changes: (
    <>
      <path d="M4 5h16M4 12h16M4 19h10" />
    </>
  ),
  dates: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  checklist: (
    <>
      <path d="m4 7 2 2 4-4M4 17l2 2 4-4M13 7h7M13 17h7" />
    </>
  ),
};

// The four pages shown in the menu. To rename a menu item, change "label".
const pages = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/what-changes", label: "What changes", icon: "changes" },
  { href: "/your-dates", label: "Your dates", icon: "dates" },
  { href: "/checklist", label: "Checklist", icon: "checklist" },
];

export default function Header() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-title">
          <span className="logo-badge" aria-hidden="true">
            18
          </span>
          <span className="site-title-text">IFRS 18 Ready</span>
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={currentPath === page.href ? "active" : undefined}
              aria-current={currentPath === page.href ? "page" : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[page.icon]}
              </svg>
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
