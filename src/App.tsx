import { Analytics } from "@vercel/analytics/react";
import { Route, Routes, useLocation } from "@keenvector/kvcl";
import { useEffect } from "react";
import { env } from "./config/env";
import { AuthLayout } from "./layouts/AuthLayout";
import { MarketingLayout } from "./layouts/MarketingLayout";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { Login } from "./pages/auth/Login";
import { AcceptableUse } from "./pages/legal/AcceptableUse";
import { DataDeletion } from "./pages/legal/DataDeletion";
import { Privacy } from "./pages/legal/Privacy";
import { Terms } from "./pages/legal/Terms";
import { WhatsAppPolicy } from "./pages/legal/WhatsAppPolicy";
import { About } from "./pages/marketing/About";
import { Contact } from "./pages/marketing/Contact";
import { Features } from "./pages/marketing/Features";
import { Home } from "./pages/marketing/Home";
import { Pricing } from "./pages/marketing/Pricing";
import { NotFound } from "./pages/NotFound";
import { Ppt } from "./ppt/Ppt";

// The old logged-in product shell had no login guard (S-10). That surface lives in
// business-admin-portal now, so its paths hand off there (its ProtectedRoute
// does the auth); with no portal configured they are simply not found.
const LEGACY_PRODUCT_PATHS = ["/onboarding", "/dashboard", "/inbox", "/contacts", "/templates", "/analytics", "/settings/*"];

function ToBusinessAdmin() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (env.businessAdminBaseUrl) window.location.replace(`${env.businessAdminBaseUrl}${pathname}`);
  }, [pathname]);
  return env.businessAdminBaseUrl ? null : <NotFound />;
}

// Sign-up lives in the tenant app, which provisions the workspace; this site
// keeps /register only as the shareable link to it (query string kept).
function ToSignup() {
  const { search } = useLocation();
  useEffect(() => {
    window.location.replace(`${env.businessAdminBaseUrl}/signup${search}`);
  }, [search]);
  return null;
}

// The docs live on their own site; /developers is the shareable entry to it,
// so nav and footer keep using plain internal links.
function ToDocs() {
  useEffect(() => {
    window.location.replace(env.docsBaseUrl);
  }, []);
  return null;
}

function App() {
  return (
    <>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/acceptable-use" element={<AcceptableUse />} />
          <Route path="/data-deletion" element={<DataDeletion />} />
          <Route path="/whatsapp" element={<WhatsAppPolicy />} />
          <Route path="/developers" element={<ToDocs />} />
        </Route>

        {/* Full-screen product tour: no site menu or footer. */}
        <Route path="/ppt" element={<Ppt />} />

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<ToSignup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {LEGACY_PRODUCT_PATHS.map((path) => (
          <Route key={path} path={path} element={<ToBusinessAdmin />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
      {env.enableAnalytics ? <Analytics /> : null}
    </>
  );
}

export default App;
