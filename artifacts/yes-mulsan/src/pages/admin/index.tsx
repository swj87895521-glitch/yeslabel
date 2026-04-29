import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { AdminSidebar } from "./components/AdminSidebar";

import Dashboard from "./dashboard";
import Inquiries from "./inquiries";
import InquiryDetail from "./inquiries/[id]";
import Products from "./products";
import Portfolio from "./portfolio";
import Faq from "./faq";
import Settings from "./settings";
import Login from "./login";

function AdminRedirect() {
  const [, setLocation] = useLocation();
  useEffect(() => {
    setLocation("/admin/login");
  }, [setLocation]);
  return null;
}

export default function AdminRouter() {
  const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";

  if (!isLoggedIn) {
    return (
      <Switch>
        <Route path="/admin/login" component={Login} />
        <Route component={AdminRedirect} />
      </Switch>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/20">
      <AdminSidebar />
      <main className="flex-1 overflow-auto p-8 lg:p-12 ml-64">
        <Switch>
          <Route path="/admin" component={Dashboard} />
          <Route path="/admin/inquiries" component={Inquiries} />
          <Route path="/admin/inquiries/:id" component={InquiryDetail} />
          <Route path="/admin/products" component={Products} />
          <Route path="/admin/portfolio" component={Portfolio} />
          <Route path="/admin/faq" component={Faq} />
          <Route path="/admin/settings" component={Settings} />
        </Switch>
      </main>
    </div>
  );
}
