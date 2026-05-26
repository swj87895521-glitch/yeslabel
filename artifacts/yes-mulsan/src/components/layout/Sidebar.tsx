import { Link, useLocation } from "wouter";
import { MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";
import { companyInfo } from "@/data/company-info";
import { mainNavLinks, supportNavLinks } from "@/components/layout/siteNavigation";

export function Sidebar() {
  const [location] = useLocation();

  const isActive = (href: string) =>
    href === "/" ? location === href : location.startsWith(href);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[180px] flex-col border-r border-[#d8cdb8] bg-[#f7f3ea] lg:flex">
      <div className="flex h-full flex-col px-5 py-6">
        <Link href="/" className="-mx-4 mb-10 block" aria-label="예스라벨 홈">
          <img
            src={yesMulsanLogo}
            alt="예스라벨"
            className="h-auto w-full object-contain px-1 py-3"
          />
        </Link>

        <nav className="space-y-1">
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "block border-l-2 px-3 py-2 text-[13px] font-medium transition-colors",
                isActive(link.href)
                  ? "border-secondary text-primary"
                  : "border-transparent text-muted-foreground hover:border-secondary/50 hover:text-primary",
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 border-t border-[#d8cdb8] pt-6">
          <p className="mb-3 text-[11px] font-semibold uppercase text-secondary">
            Quick
          </p>
          <nav className="space-y-2">
            {supportNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto space-y-5 border-t border-[#d8cdb8] pt-6">
          <div>
            <p className="text-[11px] font-semibold uppercase text-secondary">
              CS center
            </p>
            <p className="mt-2 text-lg font-semibold text-primary">{companyInfo.phone}</p>
            <div className="mt-3 space-y-1 text-[11px] leading-relaxed text-muted-foreground">
              <p>{companyInfo.operatingHours.weekday}</p>
              <p>{companyInfo.operatingHours.lunch}</p>
              <p>{companyInfo.operatingHours.holiday}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/contact"
              className="flex h-9 items-center justify-center border border-[#d8cdb8] bg-[#fbfaf5] text-primary transition-colors hover:border-secondary hover:text-secondary"
              aria-label="카카오 상담"
            >
              <MessageCircle className="h-4 w-4" />
            </Link>
            <Link
              href="/custom-order"
              className="flex h-9 items-center justify-center border border-primary bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              aria-label="빠른 견적 문의"
            >
              <Send className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
