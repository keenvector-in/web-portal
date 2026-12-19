import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Accordion, AccordionDetails, AccordionSummary, Box, MenuItem, TextField, Typography } from '@mui/material'
import { animate, AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, BookOpen, Bot, Check, ChevronDown, Clock, Contact, HeartHandshake, LayoutTemplate, Mail, MessageCircle, MessagesSquare, ShieldCheck } from 'lucide-react'
import { gsap, ScrollTrigger, scrollToId, useScrollScene } from './gsap'
import { Badge, Btn, BrowserFrame, Display, Eyebrow, Lead, Mono, RevealLines, Scaled, SectionHead, Wrap } from './ui'
import { DocsMock, InboxMock, LeadsMock, TemplatesMock } from './mocks'
import { AutoReplies, Developers, FinalCta, TechProvider, WebsiteBuilder } from './Home'
import { C, FONT, GRAD, GRAD_TEXT, SHADOW } from './tokens'

// Features, Pricing, About and Contact. Same claim rules as Home.tsx. Contact details are the ones
// on the live site (src/config/site.ts).

const DARK = { bgcolor: C.ink, color: '#fff' }
const WA_URL = `https://wa.me/917285082801?text=${encodeURIComponent("Hi KeenVector, I'd like to know more.")}`

/* ------------------------------------------------------------------ shared */
function PageHero({ eyebrow, lines, text, children }: { eyebrow: string; lines: ReactNode[]; text: ReactNode; children?: ReactNode }) {
  const ref = useScrollScene<HTMLElement>(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.rl', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.1 }, 0.1).from('.ph-fade', { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.08 }, 0.45)
    gsap.to('.ph-glow', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" sx={{ ...DARK, position: 'relative', overflow: 'hidden', pt: { xs: 17, md: 22 }, pb: { xs: 9, md: 12 } }}>
      <Box className="ph-glow" aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(45% 60% at 80% 20%, rgba(79,70,229,.45), transparent 70%), radial-gradient(30% 40% at 10% 90%, rgba(20,184,166,.16), transparent 70%)' }} />
      <Wrap sx={{ position: 'relative' }}>
        <Box className="ph-fade"><Eyebrow light>{eyebrow}</Eyebrow></Box>
        <RevealLines light size="lg" lines={lines} />
        <Lead light sx={{ mt: 3.5 }}><span className="ph-fade" style={{ display: 'block' }}>{text}</span></Lead>
        {children && <Box className="ph-fade" sx={{ mt: 5 }}>{children}</Box>}
      </Wrap>
    </Box>
  )
}

/** Text beside a product screen; the screen swings in from its side and drifts on scroll. */
function FeatureBlock({ id, I, eyebrow, title, text, points, url, screen, flip }: { id: string; I: typeof Bot; eyebrow: string; title: string; text: string; points: string[]; url: string; screen: ReactNode; flip?: boolean }) {
  const ref = useScrollScene<HTMLElement>(({ desktop, root }) => {
    gsap.from(root.querySelectorAll('.fb-copy > *'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 75%' } })
    gsap.from(root.querySelector('.fb-shot'), { x: desktop ? (flip ? -90 : 90) : 0, y: desktop ? 0 : 50, rotateY: desktop ? (flip ? 12 : -12) : 0, autoAlpha: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 75%' } })
    if (desktop) gsap.fromTo(root.querySelector('.fb-shot-in'), { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" id={id} sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 140 }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: flip ? '1.25fr .75fr' : '.75fr 1.25fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Box className="fb-copy" sx={{ order: { md: flip ? 2 : 1 } }}>
            <Box sx={{ width: 44, height: 44, borderRadius: '12px', display: 'grid', placeItems: 'center', bgcolor: C.indigoSoft, color: C.indigo, mb: 2.5 }}><I size={22} /></Box>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Display size="md">{title}</Display>
            <Lead sx={{ mt: 2.5, fontSize: { xs: 16, md: 17 } }}>{text}</Lead>
            <Box sx={{ mt: 3, display: 'grid', gap: 1.25 }}>{points.map((p) => <Box key={p} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start', fontWeight: 500 }}><Box sx={{ mt: 0.25 }}><Check size={18} color={C.teal} /></Box>{p}</Box>)}</Box>
          </Box>
          <Box className="fb-shot" sx={{ order: { md: flip ? 1 : 2 }, perspective: '1400px' }}>
            <Box className="fb-shot-in"><BrowserFrame url={url}><Scaled w={1200} h={760}>{screen}</Scaled></BrowserFrame></Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ features */
const SUBNAV: [string, string][] = [['inbox', 'Inbox'], ['auto-replies', 'Auto-replies'], ['ai', 'AI assistant'], ['leads', 'Leads'], ['templates', 'Templates'], ['website', 'Website'], ['developers', 'API']]

/** Sticky chip row; the chip for the section in view is highlighted with a sliding pill. */
function SubNav() {
  const [on, setOn] = useState(SUBNAV[0][0])
  useEffect(() => {
    const ts = SUBNAV.map(([id]) => ScrollTrigger.create({ trigger: `#${id}`, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && setOn(id) }))
    return () => ts.forEach((t) => t.kill())
  }, [])
  return (
    <Box sx={{ position: 'sticky', top: { xs: 80, md: 90 }, zIndex: 40, display: 'flex', justifyContent: 'center', px: 1.5, mt: -3.5 }}>
      <Box component="nav" aria-label="Features" sx={{ display: 'flex', gap: 0.5, p: 0.75, maxWidth: '100%', overflowX: 'auto', scrollbarWidth: 'none', borderRadius: 99, bgcolor: 'rgba(255,255,255,.85)', backdropFilter: 'blur(14px)', border: `1px solid ${C.line}`, boxShadow: SHADOW.card }}>
        {SUBNAV.map(([id, l]) => (
          <Box key={id} component="button" type="button" aria-current={on === id ? 'true' : undefined} onClick={() => scrollToId(id)} sx={{ position: 'relative', flex: 'none', font: 'inherit', fontSize: 14, fontWeight: 600, px: 2, py: 1, border: 0, borderRadius: 99, bgcolor: 'transparent', cursor: 'pointer', color: on === id ? '#fff' : C.muted, transition: 'color .3s' }}>
            {on === id && <motion.span layoutId="sub-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} style={{ position: 'absolute', inset: 0, borderRadius: 99, background: C.indigo }} />}
            <span style={{ position: 'relative' }}>{l}</span>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export function Features() {
  return (
    <>
      <PageHero eyebrow="Features" lines={['Everything a', 'chat-first business', <Box key="g" component="span" sx={GRAD_TEXT}>runs on.</Box>]} text="One inbox for WhatsApp, Instagram, website chat and email. Auto-replies, an AI assistant, leads, templates and a website, all under one login.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}><Btn href="#/">Get started</Btn><Btn kind="ghostLight" arrow={false} href="#/pricing">See pricing</Btn></Box>
      </PageHero>
      <SubNav />
      <FeatureBlock id="inbox" I={MessagesSquare} eyebrow="Shared inbox" title="Every channel, one conversation per customer." text="WhatsApp, Instagram DMs, website chat and email side by side. Your whole team replies from the browser, on the channel the customer used." points={['Reply as a team from any browser', 'One contact per person across every channel', 'Works on any laptop, no phone passed around']} url="KeenVector · Inbox" screen={<InboxMock />} />
      <AutoReplies dark />
      <FeatureBlock id="ai" I={Bot} flip eyebrow="AI assistant" title="Trained on your documents, answering in your voice." text="Upload your fees, timings and FAQs. The assistant answers on your website chat and in auto-replies, and hands the chat to your team when it isn't sure." points={['Learns from PDFs, Word files and text', 'Set the persona and tone yourself', 'Saves the visitor as a lead']} url="KeenVector · AI assistant" screen={<DocsMock />} />
      <FeatureBlock id="leads" I={Contact} eyebrow="Leads and contacts" title="Every enquiry in one list, not in screenshots." text="Website forms, chats and DMs land in one place with where they came from, so nobody falls through the cracks." points={['Where each lead came from', 'Export to CSV any time', 'Contact history across channels']} url="KeenVector · Leads" screen={<LeadsMock />} />
      <FeatureBlock id="templates" I={LayoutTemplate} flip eyebrow="WhatsApp templates" title="Submit for approval and watch it turn green." text="Write a template, submit it to Meta from the console and see the status update in place. No emails back and forth." points={['Status updates as Meta reviews it', 'Variables for names and order numbers', 'Use approved templates in replies and the API']} url="KeenVector · Templates" screen={<TemplatesMock />} />
      <TechProvider />
      <WebsiteBuilder />
      <Developers />
      <FinalCta />
    </>
  )
}

/* ------------------------------------------------------------------ pricing */
// Prices are the draft in web-portal/src/config/pricing.ts. The KB lists pricing as not claimable
// until billing-service takes payments in prod, so the page carries a draft banner. Features listed
// are only ones that are live; the config's SSO / uptime SLA lines are left out until verified.
const TIERS = ['1,000', '2,500', '5,000', '10,000'] as const
const ANNUAL = 0.2
const PLANS = [
  { name: 'Starter', tag: 'For a small team moving off one shared phone.', prices: [4999, 6999, 9999, 14999], lead: 'Includes', features: ['5 users', 'Shared inbox: WhatsApp, Instagram, website chat, email', 'Leads and contacts', 'Website builder'], cta: 'Start free trial' },
  { name: 'Growth', tag: 'For teams that want replies to go out on their own.', prices: [12999, 16999, 22999, 31999], lead: 'Everything in Starter, plus', features: ['15 users', 'Auto-replies on Instagram and WhatsApp', 'AI assistant trained on your documents', 'WhatsApp template approval'], cta: 'Start free trial', featured: true },
  { name: 'Advanced', tag: 'For businesses connecting their own systems.', prices: [24999, 31999, 41999, 54999], lead: 'Everything in Growth, plus', features: ['50 users', 'Message API with keys and idempotency', 'Webhooks to your own endpoint'], cta: 'Talk to us' }
]
const FAQS = [
  ['Which channels work today?', 'WhatsApp, Instagram (DMs and comments), website chat and email. SMS is coming soon and is not in any plan yet.'],
  ['Do I need my own WhatsApp Business account?', "You create it while connecting, through Meta's own signup inside KeenVector. KeenVector is a Meta Tech Provider, and the account is in your business's name."],
  ['Can my developers use an API?', 'Yes, on Advanced: the Message API with API keys and an Idempotency-Key, documented at docs.keenvector.in.']
]

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
/** Counts from the previous price to the new one; jumps straight there under reduced motion. */
function Price({ v }: { v: number }) {
  const [n, setN] = useState(v)
  const from = useRef(v)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(v); from.current = v; return }
    const c = animate(from.current, v, { duration: 0.55, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => { from.current = x; setN(Math.round(x)) } })
    return () => c.stop()
  }, [v])
  return <>{rupees(n)}</>
}

/** Segmented control with a Motion pill that slides to the selected option. */
function Segmented<T extends string>({ id, label, value, options, onChange, dark }: { id: string; label: string; value: T; options: [T, ReactNode][]; onChange: (v: T) => void; dark?: boolean }) {
  return (
    <Box role="radiogroup" aria-label={label} sx={{ display: 'inline-flex', p: 0.5, borderRadius: 99, bgcolor: dark ? 'rgba(255,255,255,.06)' : '#fff', border: `1px solid ${dark ? C.lineDark : C.line}` }}>
      {options.map(([v, l]) => (
        <Box key={v} component="button" type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)} sx={{ position: 'relative', font: 'inherit', fontSize: 14, fontWeight: 600, px: { xs: 1.5, sm: 2.25 }, py: 1, border: 0, borderRadius: 99, bgcolor: 'transparent', cursor: 'pointer', color: v === value ? (dark ? C.text : '#fff') : dark ? 'rgba(226,232,255,.75)' : C.muted, transition: 'color .3s', whiteSpace: 'nowrap' }}>
          {v === value && <motion.span layoutId={id} transition={{ type: 'spring', stiffness: 420, damping: 36 }} style={{ position: 'absolute', inset: 0, borderRadius: 99, background: dark ? '#fff' : C.indigo }} />}
          <span style={{ position: 'relative' }}>{l}</span>
        </Box>
      ))}
    </Box>
  )
}

export function Pricing() {
  const [annual, setAnnual] = useState<'annual' | 'monthly'>('annual')
  const [tier, setTier] = useState<(typeof TIERS)[number]>('1,000')
  const ti = TIERS.indexOf(tier)
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.pr-card', { y: 60, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.pr-cards', start: 'top 85%' } })
    gsap.from('.pr-faq', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.7, scrollTrigger: { trigger: '.pr-faqs', start: 'top 85%' } })
  })
  return (
    <>
      <PageHero eyebrow="Pricing" lines={['Pay for the people', <Box key="g" component="span" sx={GRAD_TEXT}>you talk to.</Box>]} text="Plans are priced by monthly active contacts. Every plan includes the shared inbox for all four live channels.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          <Segmented dark id="pr-cycle" label="Billing cycle" value={annual} onChange={setAnnual} options={[['annual', <>Yearly <Box component="span" sx={{ color: C.teal, ml: 0.5 }}>−20%</Box></>], ['monthly', 'Monthly']]} />
        </Box>
      </PageHero>
      <Box ref={ref} component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Wrap>
          <Box role="note" sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: 2, mb: 5, borderRadius: '14px', bgcolor: C.warnSoft, color: C.warn, fontSize: 14.5, lineHeight: 1.5 }}>
            <Box sx={{ mt: 0.25 }}><AlertTriangle size={18} /></Box>
            <span><b>Draft prices.</b> Taken from the live site's config. Billing doesn't take payments in production yet, so keep this page unpublished until it does.</span>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 4 }}>
            <Typography sx={{ fontWeight: 600 }}>Monthly active contacts</Typography>
            <Segmented id="pr-tier" label="Monthly active contacts" value={tier} onChange={setTier} options={TIERS.map((t) => [t, t])} />
            <Typography sx={{ color: C.muted, fontSize: 14 }}>More than 10,000? <Box component="a" href="#/contact" sx={{ color: C.indigo, fontWeight: 600 }}>Talk to us</Box></Typography>
          </Box>
          <Box className="pr-cards" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, alignItems: 'stretch' }}>
            {PLANS.map((p) => {
              const m = p.prices[ti]
              const eff = annual === 'annual' ? Math.round(m * (1 - ANNUAL)) : m
              return (
                <Box key={p.name} className="pr-card" sx={{ position: 'relative', borderRadius: '24px', p: '1.5px', background: p.featured ? GRAD : C.line, boxShadow: p.featured ? SHADOW.glow : SHADOW.card }}>
                  <Box sx={{ height: '100%', boxSizing: 'border-box', borderRadius: '22.5px', bgcolor: p.featured ? C.ink : '#fff', color: p.featured ? '#fff' : C.text, p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Typography sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: 24, letterSpacing: '-0.03em' }}>{p.name}</Typography>{p.featured && <Badge tone="teal">Most picked</Badge>}</Box>
                    <Typography sx={{ mt: 0.75, fontSize: 14.5, color: p.featured ? 'rgba(226,232,255,.7)' : C.muted, minHeight: 44 }}>{p.tag}</Typography>
                    <Box sx={{ mt: 3, display: 'flex', alignItems: 'baseline', gap: 0.75 }}>
                      <Typography component="span" sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: 44, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}><Price v={eff} /></Typography>
                      <Typography component="span" sx={{ opacity: 0.6 }}>/month</Typography>
                    </Box>
                    <Typography sx={{ fontSize: 13, opacity: 0.6, minHeight: 20 }}>{annual === 'annual' ? `${rupees(eff * 12)} billed yearly` : 'billed monthly'}</Typography>
                    <Box sx={{ mt: 3 }}><Btn kind={p.featured ? 'light' : 'primary'} href={p.cta === 'Talk to us' ? '#/contact' : '#/'}>{p.cta}</Btn></Box>
                    <Mono sx={{ mt: 4, mb: 1.5, fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase', opacity: 0.6 }}>{p.lead}</Mono>
                    <Box sx={{ display: 'grid', gap: 1.25 }}>{p.features.map((f) => <Box key={f} sx={{ display: 'flex', gap: 1.25, fontSize: 15 }}><Box sx={{ mt: 0.25 }}><Check size={17} color={C.teal} /></Box>{f}</Box>)}</Box>
                  </Box>
                </Box>
              )
            })}
          </Box>
          <Box className="pr-faqs" sx={{ mt: { xs: 10, md: 14 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.7fr 1.3fr' }, gap: { xs: 3, md: 8 } }}>
            <Box><Eyebrow>Questions</Eyebrow><Display size="md">Before you ask.</Display></Box>
            <Box>
              {FAQS.map(([q, a]) => (
                <Accordion key={q} className="pr-faq" disableGutters elevation={0} sx={{ bgcolor: 'transparent', borderBottom: `1px solid ${C.line}`, '&::before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ChevronDown size={20} />} sx={{ px: 0, py: 1 }}><Typography sx={{ fontWeight: 600, fontSize: 17 }}>{q}</Typography></AccordionSummary>
                  <AccordionDetails sx={{ px: 0, pt: 0, pb: 2.5, color: C.muted, lineHeight: 1.65 }}>{a}</AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Box>
        </Wrap>
      </Box>
      <FinalCta />
    </>
  )
}

/* ------------------------------------------------------------------ about */
const STATEMENT = 'Small businesses lose customers in unread DMs, missed WhatsApps and one phone passed around the shop. We are building one place to answer all of them, quickly and honestly.'
const PRINCIPLES = [
  { I: ShieldCheck, t: 'Honest about what works', s: 'We only list what you can use today. SMS is coming soon, so we say "coming soon".' },
  { I: HeartHandshake, t: 'Your accounts stay yours', s: "You connect WhatsApp and Instagram through Meta's own signup. The accounts are in your name." },
  { I: Clock, t: 'Built for chat-first businesses', s: 'Clinics, coaching institutes, D2C brands and local shops that sell over chat, starting in India.' }
]
const LIVE = ['WhatsApp, Instagram DMs and comments, website chat, email', 'Auto-replies on Instagram and WhatsApp', 'AI assistant trained on your documents', 'Leads and contacts', 'WhatsApp template approval', 'Website builder', 'Message API and webhooks']

export function About() {
  const ref = useScrollScene<HTMLElement>(() => {
    // word-by-word ink-in as the statement scrolls through the viewport
    gsap.fromTo('.ab-w', { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.ab-statement', start: 'top 80%', end: 'bottom 45%', scrub: true } })
    gsap.from('.ab-card', { y: 50, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.ab-cards', start: 'top 85%' } })
    gsap.from('.ab-live > *', { x: -20, autoAlpha: 0, stagger: 0.06, duration: 0.6, scrollTrigger: { trigger: '.ab-live', start: 'top 85%' } })
  })
  return (
    <>
      <PageHero eyebrow="About" lines={['Every customer', <Box key="g" component="span" sx={GRAD_TEXT}>gets an answer.</Box>]} text="KeenVector is a business communication platform: one inbox for the conversations your customers already start on WhatsApp, Instagram, your website and email." />
      <Box ref={ref}>
        <Box component="section" sx={{ py: { xs: 10, md: 16 } }}>
          <Wrap>
            <Box className="ab-statement"><Display size="lg" sx={{ maxWidth: 1050 }}>
              {STATEMENT.split(' ').map((w, i) => <Box key={i} component="span" className="ab-w">{w} </Box>)}
            </Display></Box>
          </Wrap>
        </Box>
        <Box component="section" sx={{ pb: { xs: 10, md: 16 } }}>
          <Wrap>
            <Box className="ab-cards" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
              {PRINCIPLES.map(({ I, t, s }) => (
                <Box key={t} className="ab-card" sx={{ bgcolor: '#fff', borderRadius: '24px', p: 3.5, boxShadow: SHADOW.card }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: '12px', display: 'grid', placeItems: 'center', background: GRAD, color: '#fff', mb: 2.5 }}><I size={21} /></Box>
                  <Typography sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: 22, letterSpacing: '-0.03em' }}>{t}</Typography>
                  <Typography sx={{ mt: 1, color: C.muted, lineHeight: 1.6 }}>{s}</Typography>
                </Box>
              ))}
            </Box>
          </Wrap>
        </Box>
        <Box component="section" sx={{ bgcolor: '#fff', py: { xs: 10, md: 14 } }}>
          <Wrap>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 8 } }}>
              <SectionHead eyebrow="What works today" title="Live now, and what's next." text="A plain list, so you know exactly what you're signing up for." />
              <Box className="ab-live" sx={{ display: 'grid', gap: 1.5, alignContent: 'start' }}>
                {LIVE.map((l) => <Box key={l} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', p: 2, borderRadius: '14px', border: `1px solid ${C.line}`, fontWeight: 500 }}><Badge tone="ok">Live</Badge>{l}</Box>)}
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', p: 2, borderRadius: '14px', border: `1px dashed ${C.line}`, fontWeight: 500, color: C.muted }}><Badge tone="grey">Coming soon</Badge>SMS</Box>
              </Box>
            </Box>
          </Wrap>
        </Box>
      </Box>
      <TechProvider />
      <FinalCta />
    </>
  )
}

/* ------------------------------------------------------------------ contact */
const TOPICS = ['Getting started', 'Pricing', 'Support with my account', 'Developers and the API', 'Something else']
type Form = { name: string; email: string; topic: string; message: string }

export function ContactPage() {
  const [f, setF] = useState<Form>({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [err, setErr] = useState<Partial<Form>>({})
  const [sent, setSent] = useState(false)
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const x: Partial<Form> = {}
    if (!f.name.trim()) x.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (f.message.trim().length < 10) x.message = 'Tell us a little more (10 characters or more).'
    setErr(x)
    if (!Object.keys(x).length) setSent(true)
  }
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.ct-side > *', { x: 40, autoAlpha: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.3 })
    gsap.from('.ct-form', { y: 50, autoAlpha: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 })
  })
  const field = { '& .MuiOutlinedInput-root': { borderRadius: '14px', bgcolor: '#fff' } }
  const side: [typeof Mail, string, string, string][] = [
    [MessageCircle, 'WhatsApp us', '+91 72850 82801', WA_URL],
    [Mail, 'Email', 'support@keenvector.in', 'mailto:support@keenvector.in'],
    [BookOpen, 'Developer docs', 'docs.keenvector.in', 'https://docs.keenvector.in']
  ]
  return (
    <>
      <PageHero eyebrow="Contact" lines={['Talk to a person,', <Box key="g" component="span" sx={GRAD_TEXT}>not a ticket queue.</Box>]} text="Questions about the product, pricing or connecting WhatsApp? Write to us here or message us on WhatsApp." />
      <Box ref={ref} component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Wrap>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr .7fr' }, gap: { xs: 5, md: 6 }, alignItems: 'start' }}>
            <Box className="ct-form" sx={{ bgcolor: '#fff', borderRadius: '28px', p: { xs: 3, md: 5 }, boxShadow: SHADOW.card, minHeight: 460 }}>
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} style={{ textAlign: 'center', padding: '48px 0' }}>
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }} style={{ width: 72, height: 72, borderRadius: '50%', background: GRAD, display: 'grid', placeItems: 'center', margin: '0 auto 24px' }}><Check size={36} color="#fff" /></motion.div>
                    <Display size="md" component="h2">Thanks, {f.name.split(' ')[0]}.</Display>
                    <Lead sx={{ mx: 'auto', mt: 2 }}>We'll reply to {f.email}.</Lead>
                    <Typography sx={{ mt: 2, color: C.muted, fontSize: 13, fontFamily: FONT.mono }}>Prototype: nothing was sent.</Typography>
                    <Box sx={{ mt: 4 }}><Btn kind="ghost" arrow={false} onClick={() => { setSent(false); setF({ ...f, message: '' }) }}>Send another</Btn></Box>
                  </motion.div>
                ) : (
                  <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -16 }} style={{ display: 'grid', gap: 20 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                      <TextField label="Your name" value={f.name} onChange={set('name')} error={!!err.name} helperText={err.name} autoComplete="name" sx={field} />
                      <TextField label="Work email" type="email" value={f.email} onChange={set('email')} error={!!err.email} helperText={err.email} autoComplete="email" sx={field} />
                    </Box>
                    <TextField select label="What is it about?" value={f.topic} onChange={set('topic')} sx={field}>{TOPICS.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}</TextField>
                    <TextField label="Message" multiline minRows={5} value={f.message} onChange={set('message')} error={!!err.message} helperText={err.message} sx={field} />
                    <Box><Btn onClick={() => submit({ preventDefault() {} } as React.FormEvent)}>Send message</Btn></Box>
                  </motion.form>
                )}
              </AnimatePresence>
            </Box>
            <Box className="ct-side" sx={{ display: 'grid', gap: 2 }}>
              {side.map(([I, t, v, href]) => (
                <Box key={t} component={motion.a} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" whileHover={{ y: -4 }} sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2.5, borderRadius: '20px', bgcolor: '#fff', boxShadow: SHADOW.card, color: C.text, textDecoration: 'none' }}>
                  <Box sx={{ width: 46, height: 46, borderRadius: '14px', display: 'grid', placeItems: 'center', bgcolor: I === MessageCircle ? C.wa : C.indigoSoft, color: I === MessageCircle ? '#fff' : C.indigo, flex: 'none' }}><I size={21} /></Box>
                  <Box><b>{t}</b><Box sx={{ color: C.muted, fontSize: 14.5 }}>{v}</Box></Box>
                </Box>
              ))}
              <Box sx={{ ...DARK, borderRadius: '20px', p: 3, mt: 1 }}>
                <Eyebrow light>Already a customer?</Eyebrow>
                <Typography sx={{ color: 'rgba(226,232,255,.75)', lineHeight: 1.6 }}>Email us from the address you signed up with, so we can find your account straight away.</Typography>
              </Box>
            </Box>
          </Box>
        </Wrap>
      </Box>
    </>
  )
}
