import { Link, useLocation } from "wouter";
import { LayoutDashboard, MessageSquare, Package, Image as ImageIcon, HelpCircle, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import yesMulsanLogo from "@assets/yes-label-logo-optimized.png";

const menuItems = [
  { name: "대시보드", href: "/admin", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "견적문의 관리", href: "/admin/inquiries", icon: <MessageSquare className="w-5 h-5" /> },
  { name: "제품 관리", href: "/admin/products", icon: <Package className="w-5 h-5" /> },
  { name: "제작사례 관리", href: "/admin/portfolio", icon: <ImageIcon className="w-5 h-5" /> },
  { name: "FAQ 관리", href: "/admin/faq", icon: <HelpCircle className="w-5 h-5" /> },
  { name: "기본 설정", href: "/admin/settings", icon: <Settings className="w-5 h-5" /> },
];

export function AdminSidebar() {
  const [location] = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    window.location.href = "/admin/login";
  };

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-primary text-primary-foreground flex flex-col z-50">
      <div className="h-16 flex items-center px-6 border-b border-primary-foreground/10 shrink-0">
        <img
          src={yesMulsanLogo}
          alt="예스라벨"
          className="h-auto w-32 object-contain"
        />
        <span className="ml-2 text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded">Admin</span>
      </div>

      <div className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = item.href === "/admin" 
            ? location === "/admin" 
            : location.startsWith(item.href);

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors text-sm font-medium",
                isActive 
                  ? "bg-secondary text-secondary-foreground" 
                  : "text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-white"
              )}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-primary-foreground/10 shrink-0">
        <button 
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-md transition-colors text-sm font-medium text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-white"
        >
          <LogOut className="w-5 h-5" />
          로그아웃
        </button>
      </div>
    </aside>
  );
}
