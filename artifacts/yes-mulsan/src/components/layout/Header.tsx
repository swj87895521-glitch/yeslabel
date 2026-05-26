import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";
import { mainNavLinks, supportNavLinks } from "@/components/layout/siteNavigation";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#d8cdb8] bg-[#f7f3ea]/95 backdrop-blur lg:hidden">
      <div className="container mx-auto flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-4">
        <Link
          href="/"
          className="flex min-w-0 items-center"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="예스라벨 홈"
        >
          <img
            src={yesMulsanLogo}
            alt="예스라벨"
            className="h-auto w-[clamp(7.5rem,45vw,10rem)] object-contain"
          />
        </Link>

        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center text-primary"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#d8cdb8] bg-background">
          <div className="container mx-auto flex flex-col gap-5 px-3 py-5 sm:px-4">
            <nav className="grid gap-1">
              {mainNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "border-b border-border/60 py-3 text-sm font-medium",
                    location.startsWith(link.href)
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-2">
              {supportNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center border border-border bg-muted/40 px-3 py-2 text-xs leading-snug text-muted-foreground"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <Link href="/custom-order" onClick={() => setMobileMenuOpen(false)}>
              <Button className="h-12 w-full rounded-none bg-primary text-primary-foreground">
                견적 문의하기
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
