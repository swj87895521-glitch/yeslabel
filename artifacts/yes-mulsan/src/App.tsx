import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Layouts
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Sidebar } from "@/components/layout/Sidebar";
import { AdminSidebar } from "@/pages/admin/components/AdminSidebar";
import { Seo } from "@/components/layout/Seo";

const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/home"));
const Products = lazy(() => import("@/pages/products"));
const ProductDetail = lazy(() => import("@/pages/products/[slug]"));
const Portfolio = lazy(() => import("@/pages/portfolio"));
const PortfolioDetail = lazy(() => import("@/pages/portfolio/[id]"));
const OrderGuide = lazy(() => import("@/pages/order-guide"));
const About = lazy(() => import("@/pages/about"));
const Contact = lazy(() => import("@/pages/contact"));
const CustomOrder = lazy(() => import("@/pages/custom-order"));
const CustomOrderComplete = lazy(() => import("@/pages/custom-order/complete"));
const SelfDesign = lazy(() => import("@/pages/self-design"));

const AdminLogin = lazy(() => import("@/pages/admin/login"));
const AdminDashboard = lazy(() => import("@/pages/admin/dashboard"));
const AdminInquiries = lazy(() => import("@/pages/admin/inquiries"));
const AdminInquiryDetail = lazy(() => import("@/pages/admin/inquiries/[id]"));
const AdminProducts = lazy(() => import("@/pages/admin/products"));
const AdminPortfolio = lazy(() => import("@/pages/admin/portfolio"));
const AdminFaq = lazy(() => import("@/pages/admin/faq"));
const AdminSettings = lazy(() => import("@/pages/admin/settings"));

const queryClient = new QueryClient();

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <div className="min-h-screen lg:ml-[180px]">
        <main>{children}</main>
        <Footer />
      </div>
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
            <Route path="/self-design" component={SelfDesign} />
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
          <Seo />
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
                불러오는 중입니다.
              </div>
            }
          >
            <Router />
          </Suspense>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
