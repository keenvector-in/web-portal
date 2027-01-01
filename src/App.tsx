import { Analytics } from "@vercel/analytics/react";
import { Route, Routes, useLocation } from "@keenvector/kvcl";
import { useEffect } from "react";
import { env } from "./config/env";
import { MarketingLayout } from "./layouts/MarketingLayout";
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

// Log in, password reset and the product itself live in the tenant app (app.keenvector.in). These
// paths stay here only as links to the same path there; its ProtectedRoute does the auth.
const APP_PATHS = ["/login", "/forgot-password", "/onboarding", "/dashboard", "/inbox", "/contacts", "/templates", "/analytics", "/settings/*"];

function ToApp() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.location.replace(`${env.businessAdminBaseUrl}${pathname}${search}`);
  }, [pathname, search]);
  return null;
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

        <Route path="/register" element={<ToSignup />} />
        {APP_PATHS.map((path) => (
          <Route key={path} path={path} element={<ToApp />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
      {env.enableAnalytics ? <Analytics /> : null}
    </>
  );
}

export default App;
