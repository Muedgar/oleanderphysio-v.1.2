"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X } from "lucide-react";
import { useState } from "react";

import {
  brandAssets,
  imageAltText,
  mainNavigation,
  siteConfig,
} from "../../../content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return normalizedPath.startsWith(href);
}

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border/70 bg-white/80 backdrop-blur-xl">
        <nav
          className="container flex min-h-[4.5rem] items-center justify-between gap-4 py-2"
          aria-label="Main"
        >
          <Link
            href="/"
            className="focus-ring flex shrink-0 items-center rounded-md"
            aria-label={`${siteConfig.name} home`}
            onClick={() => setIsOpen(false)}
          >
            <Image
              src={brandAssets.logo}
              alt={imageAltText.logo}
              width={258}
              height={92}
              priority
              className="h-11 w-auto md:h-12"
            />
          </Link>

          <div className="hidden items-center gap-0.5 xl:flex">
            {mainNavigation
              .filter((item) => item.href !== "/" && item.href !== "/book/")
              .map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-ring whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    active && "bg-secondary text-primary",
                    item.href === "/foundation/" && "ml-1 border border-primary/40 text-primary hover:bg-primary hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/book/">
                <CalendarDays aria-hidden="true" />
                <span className="xl:hidden">Book an appointment</span>
                <span className="hidden xl:inline">Book now</span>
              </Link>
            </Button>
            <button
              type="button"
              className="focus-ring inline-flex size-11 items-center justify-center rounded-md border border-border bg-background text-foreground xl:hidden"
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((value) => !value)}
            >
              {isOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {isOpen ? (
          <div id="mobile-menu" className="border-t border-border bg-background xl:hidden">
            <div className="container grid gap-1 py-4">
              {mainNavigation.map((item) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "focus-ring rounded-md px-3 py-3 text-base font-semibold text-muted-foreground",
                      active && "bg-secondary text-primary",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-border pt-3">
                <Button asChild className="w-full">
                  <Link href="/book/" onClick={() => setIsOpen(false)}>
                    <CalendarDays aria-hidden="true" />
                    Book an appointment
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
