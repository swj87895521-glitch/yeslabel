import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Layouts
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminSidebar } from "@/pages/admin/components/AdminSidebar";

// Pages
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/products/[slug]";
import Portfolio from "@/pages/portfolio";
import PortfolioDetail from "@/pages/portfolio/[id]";
import OrderGuide from "@/pages/order-guide";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import CustomOrder from "@/pages/custom-order";
import CustomOrderComplete from "@/pages/custom-order/complete";

// Admin pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminInquiries from "@/pages/admin/inquiries";
import AdminInquiryDetail from "@/pages/admin/inquiries/[id]";
import AdminProducts from "@/pages/admin/products";
import AdminPortfolio from "@/pages/admin/portfolio";
import AdminFaq from "@/pages/admin/faq";
import AdminSettings from "@/pages/admin/settings";

const queryClient = new QueryClient();

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-muted/20">
      <AdminSidebar />
      <main className="flex-1 overflow-auto p-8 lg:p-12 ml-64">
        {children}
      </main>
    </div>
  );
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";

  useEffect(() => {
    if (!isLoggedIn) {
      setLocation("/admin/login");
    }
  }, [isLoggedIn, setLocation]);

  if (!isLoggedIn) return null;

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin">
        <AdminGuard>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/inquiries">
        <AdminGuard>
          <AdminLayout>
            <AdminInquiries />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/inquiries/:id">
        <AdminGuard>
          <AdminLayout>
            <AdminInquiryDetail />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/products">
        <AdminGuard>
          <AdminLayout>
            <AdminProducts />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/portfolio">
        <AdminGuard>
          <AdminLayout>
            <AdminPortfolio />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/faq">
        <AdminGuard>
          <AdminLayout>
            <AdminFaq />
          </AdminLayout>
        </AdminGuard>
      </Route>
      <Route path="/admin/settings">
        <AdminGuard>
          <AdminLayout>
            <AdminSettings />
          </AdminLayout>
        </AdminGuard>
      </Route>

      <Route path="*">
        <MainLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/products" component={Products} />
            <Route path="/products/:slug" component={ProductDetail} />
            <Route path="/portfolio" component={Portfolio} />
            <Route path="/portfolio/:id" component={PortfolioDetail} />
            <Route path="/order-guide" component={OrderGuide} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/custom-order" component={CustomOrder} />
            <Route path="/custom-order/complete" component={CustomOrderComplete} />
            <Route component={NotFound} />
          </Switch>
        </MainLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
