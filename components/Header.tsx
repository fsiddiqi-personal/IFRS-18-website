"use client"; // runs in the browser so it can tell which page is open

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four pages shown in the menu. To rename a menu item, change "label".
const pages = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-title">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={currentPath === page.href ? "active" : undefined}
              aria-current={currentPath === page.href ? "page" : undefined}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
