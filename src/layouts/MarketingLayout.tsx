import { Link, Menu, MessageCircle, NavLink, Outlet, Phone, X, useLocation } from "@keenvector/kvcl";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { env } from "../config/env";
import { Logo } from "../components/Logo";
import { Cursor } from "../components/site/Cursor";
import { Btn, Wrap } from "../components/site/ui";
import { footerLinks, marketingNav, phoneUrl, site, whatsappUrl } from "../config/site";

// 2026-12-19 redesign: plain white bar (hairline once scrolled), dark ink footer.

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const link = "rounded-lg px-3 py-2 text-[14.5px] font-medium text-kv-muted no-underline hover:bg-kv-ink/[0.06] hover:text-kv-ink";
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white ${scrolled ? "border-kv-line" : "border-transparent"}`}>
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-2 px-5 md:px-10">
        <Link to="/" aria-label="KeenVector home" className="shrink-0">
          <Logo onLight />
        </Link>
        <span className="flex-1" />
        <div className="hidden items-center gap-0.5 md:flex">
          {marketingNav.map((item) => (
            <NavLink key={item.href} to={item.href} className={({ isActive }) => `${link} ${isActive ? "!font-semibold !text-kv-ink" : ""}`}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/login" className={`${link} ml-2`}>Log in</Link>
          <Btn to="/register" small>Get started</Btn>
        </div>
        {/* phones: the sign-up button stays in the bar, not only behind the menu */}
        <span className="md:hidden"><Btn to="/register" small>Get started</Btn></span>
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl bg-kv-ground text-kv-ink md:hidden">
          <Menu size={20} />
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }} className="fixed inset-0 z-[60] overflow-y-auto bg-kv-ink p-6">
            <div className="mb-10 flex items-center justify-between">
              <Logo />
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white">
                <X size={20} />
              </button>
            </div>
            {marketingNav.map((item) => (
              <Link key={item.href} to={item.href} className="block py-3 font-display text-[34px] font-bold tracking-[-0.03em] text-white no-underline">
                {item.label}
              </Link>
            ))}
            <Link to="/login" className="block py-3 font-display text-[34px] font-bold tracking-[-0.03em] text-white/70 no-underline">Log in</Link>
            <div className="mt-8"><Btn to="/register">Get started</Btn></div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-kv-ink pb-8 pt-16 text-white md:pt-20">
      <Wrap>
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-[360px]">
            <Logo />
            <p className="mt-5 leading-relaxed text-[rgba(226,232,255,.65)]">Every customer conversation in one place, with an AI assistant that answers when you can't.</p>
            <a href={`mailto:${site.supportEmail}`} className="mt-4 block text-[15px] text-[rgba(226,232,255,.75)] no-underline hover:text-white">{site.supportEmail}</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-1.5 flex items-center gap-1.5 text-[15px] text-[rgba(226,232,255,.75)] no-underline hover:text-white">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {site.whatsappDisplay}
            </a>
            <a href={phoneUrl} className="mt-1.5 flex items-center gap-1.5 text-[15px] text-[rgba(226,232,255,.75)] no-underline hover:text-white">
              <Phone className="h-4 w-4" aria-hidden /> Call {site.whatsappDisplay}
            </a>
          </div>
          <div className="flex flex-wrap gap-12 text-[15px] text-[rgba(226,232,255,.75)]">
            <FooterColumn title="Product" links={footerLinks.product} />
            <FooterColumn title="Company" links={footerLinks.company} />
            <FooterColumn title="Legal" links={footerLinks.legal} />
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-[rgba(226,232,255,.5)]">
          <span>© {new Date().getFullYear()} {site.legal.name} ({site.legal.udyam}), {site.legal.location}. All rights reserved.</span>
          <span>Meta Tech Provider</span>
        </div>
      </Wrap>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div className="grid content-start gap-2">
      <b className="text-white">{title}</b>
      {links.map((l) => (
        <Link key={l.href} to={l.href} className="text-inherit no-underline hover:text-white">{l.label}</Link>
      ))}
    </div>
  );
}

// KeenVector eats its own cooking: the marketing site carries the same
// embeddable chatbot a tenant would paste on theirs, pointed at the
// KeenVector tenant, so Vector pitches the product to visitors.
function useChatWidget() {
  useEffect(() => {
    if (!env.chatWidgetUrl || document.getElementById("keenvector-chat-script")) return;
    const s = document.createElement("script");
    s.id = "keenvector-chat-script";
    s.src = env.chatWidgetUrl;
    s.async = true;
    s.dataset.site = env.chatSiteSlug;
    if (env.chatApiBaseUrl) s.dataset.api = env.chatApiBaseUrl;
    document.body.appendChild(s);
  }, []);
}

export function MarketingLayout() {
  useChatWidget();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="kv-site flex min-h-screen flex-col bg-kv-ground text-kv-ink">
      <a href="#main" className="absolute -left-[999px] focus:left-3 focus:top-3 focus:z-[99] focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
      <Cursor />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Bottom-left: the chat widget's bubble owns bottom-right. */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with us on WhatsApp, ${site.whatsappDisplay}`}
        className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_2px_8px_rgba(18,19,23,.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kv-brand focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6" aria-hidden />
      </a>
    </div>
  );
}
