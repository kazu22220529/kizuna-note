"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/auth/auth-ui";

const navigationItems = [
  { href: "/", label: "ホーム", icon: "home" },
  { href: "/schedule", label: "スケジュール", icon: "schedule" },
  { href: "/menu", label: "メニュー", icon: "menu" },
] as const;

type NavigationItem = (typeof navigationItems)[number];
type IconName = NavigationItem["icon"];

function isActivePath(pathname: string, href: NavigationItem["href"]) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function NavigationIcon({ name }: { name: IconName }) {
  const commonProps = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "size-5 shrink-0",
  };

  if (name === "home") {
    return (
      <svg {...commonProps}>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </svg>
    );
  }

  if (name === "schedule") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function NavigationLinks({
  pathname,
  variant,
}: {
  pathname: string;
  variant: "sidebar" | "bottom";
}) {
  return navigationItems.map((item) => {
    const active = isActivePath(pathname, item.href);
    const className =
      variant === "sidebar"
        ? `flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-semibold transition ${
            active
              ? "bg-brand-soft text-brand"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`
        : `flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium transition ${
            active ? "text-brand" : "text-slate-500 hover:text-slate-800"
          }`;

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={className}
      >
        <NavigationIcon name={item.icon} />
        <span className={variant === "bottom" ? "truncate" : undefined}>
          {item.label}
        </span>
      </Link>
    );
  });
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 md:flex">
      <Link
        href="/"
        aria-label="KizunaNote ホーム"
        className="mb-10 inline-flex w-fit rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
      >
        <BrandLogo />
      </Link>
      <nav aria-label="メインナビゲーション" className="space-y-2">
        <NavigationLinks pathname={pathname} variant="sidebar" />
      </nav>
    </aside>
  );
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="メインナビゲーション"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 px-2 pb-2 pt-1 shadow-[0_-8px_24px_-20px_rgba(15,23,42,0.35)] backdrop-blur md:hidden"
    >
      <div className="mx-auto flex max-w-xl items-center justify-around">
        <NavigationLinks pathname={pathname} variant="bottom" />
      </div>
    </nav>
  );
}
