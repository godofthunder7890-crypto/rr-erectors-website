import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Layout } from "@/components/layout";
import { AdminLayout } from "@/components/admin-layout";

// Public pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Gallery from "@/pages/gallery";
import Contact from "@/pages/contact";

// Admin pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminServices from "@/pages/admin/services";
import AdminGallery from "@/pages/admin/gallery";
import AdminInquiries from "@/pages/admin/inquiries";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      {/* Admin Auth Route (No layout) */}
      <Route path="/admin/login" component={AdminLogin} />

      {/* Admin Protected Routes */}
      <Route path="/admin">
        {() => (
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/services">
        {() => (
          <AdminLayout>
            <AdminServices />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/gallery">
        {() => (
          <AdminLayout>
            <AdminGallery />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/inquiries">
        {() => (
          <AdminLayout>
            <AdminInquiries />
          </AdminLayout>
        )}
      </Route>

      {/* Public Routes */}
      <Route path="/">
        {() => (
          <Layout>
            <Home />
          </Layout>
        )}
      </Route>
      <Route path="/about">
        {() => (
          <Layout>
            <About />
          </Layout>
        )}
      </Route>
      <Route path="/services">
        {() => (
          <Layout>
            <Services />
          </Layout>
        )}
      </Route>
      <Route path="/gallery">
        {() => (
          <Layout>
            <Gallery />
          </Layout>
        )}
      </Route>
      <Route path="/contact">
        {() => (
          <Layout>
            <Contact />
          </Layout>
        )}
      </Route>

      <Route>
        {() => (
          <Layout>
            <NotFound />
          </Layout>
        )}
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
