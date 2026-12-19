import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Box, TextField, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { Bot, Check, Code2, Contact, LayoutTemplate, MessagesSquare, ShieldCheck, Sparkles, UserRound, Zap } from 'lucide-react'
import { gsap, ScrollTrigger, scrollToId, useScrollScene } from './gsap'
import { Badge, Btn, BrowserFrame, CHANNEL, ChannelDot, Display, Eyebrow, Lead, Mono, PhoneFrame, RevealLines, Scaled, SectionHead, Wrap, type Channel } from './ui'
import { AssistantMock, ChatPhone, IgPostPhone, InboxMock, LeadsMock, RulesMock, SITE_THEMES, TemplatesMock, THREADS, WebsiteMock } from './mocks'
import { C, FONT, GRAD, GRAD_TEXT, SHADOW } from './tokens'

// KeenVector homepage concept. Copy follows vector/kb/08-market/problems-and-positioning.md: only
// what is live is claimed (WhatsApp, Instagram, website chat, email); SMS says "coming soon";
// auto-replies and "Meta Tech Provider" (words only) since 2026-12-19; no workflow builder,
// pricing, ROI or partner badges.

const DARK = { bgcolor: C.ink, color: '#fff' }

/* ------------------------------------------------------------------ 1. hero */
function Hero() {
  const ref = useScrollScene<HTMLElement>(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.rl', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.1 }, 0.1)
      .from('.hero-fade', { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.08 }, 0.5)
      .from('.hero-inbox', { autoAlpha: 0, y: 40, scale: 0.96, duration: 1.1 }, 0.35)
      .from('.hero-row', { autoAlpha: 0, x: (i) => (i % 2 ? 60 : -60), duration: 0.7, stagger: 0.14 }, 0.8)
      .from('.hero-chip', { autoAlpha: 0, y: 16, scale: 0.9, duration: 0.7, stagger: 0.18, ease: 'back.out(1.6)' }, 1.4)
    // parallax: the inbox drifts up, the chips faster, the glow lags
    const st = { trigger: '.hero-sec', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-visual', { yPercent: -12, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-chip-a', { y: -90, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-chip-b', { y: -150, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-glow', { yPercent: 25, ease: 'none', scrollTrigger: st })
  })
  return (
    <Box ref={ref} component="section" className="hero-sec" sx={{ ...DARK, position: 'relative', overflow: 'hidden', minHeight: '100svh', display: 'flex', alignItems: 'center', pt: { xs: 15, md: 14 }, pb: { xs: 10, md: 8 } }}>
      <Box className="hero-glow" aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(50% 45% at 75% 35%, rgba(79,70,229,.45), transparent 70%), radial-gradient(35% 35% at 20% 80%, rgba(20,184,166,.18), transparent 70%)' }} />
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)' }} />
      <Wrap sx={{ position: 'relative' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr .95fr' }, gap: { xs: 7, md: 6 }, alignItems: 'center' }}>
          <Box>
            <Box className="hero-fade" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.75, mb: 3.5, borderRadius: 99, border: `1px solid ${C.lineDark}`, bgcolor: 'rgba(255,255,255,.04)', fontSize: 13.5, color: 'rgba(226,232,255,.85)' }}>
              {(['whatsapp', 'instagram', 'web', 'email'] as Channel[]).map((c) => <ChannelDot key={c} ch={c} size={18} />)}
              <span style={{ marginLeft: 4 }}>WhatsApp · Instagram · Website chat · Email</span>
            </Box>
            <RevealLines light lines={['Stop losing', 'customers in', <Box key="g" component="span" sx={GRAD_TEXT}>your DMs.</Box>]} />
            <Lead light sx={{ mt: 4 }}><span className="hero-fade" style={{ display: 'block' }}>Every customer conversation in one inbox, with an AI assistant that answers when you can't.</span></Lead>
            <Box className="hero-fade" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 5 }}>
              <Btn href="#/">Get started</Btn>
              <Btn kind="ghostLight" arrow={false} onClick={() => scrollToId('product')}>See the inbox</Btn>
            </Box>
            <Box className="hero-fade" sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1.5, md: 3 }, mt: 5, fontSize: 14, color: 'rgba(226,232,255,.7)' }}>
              {['Sign up with Google or Facebook', 'Auto-replies on Instagram and WhatsApp', 'Meta Tech Provider'].map((t) => <Box key={t} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Check size={16} color={C.teal} />{t}</Box>)}
            </Box>
          </Box>
          <Box className="hero-visual" sx={{ position: 'relative', maxWidth: 520, mx: 'auto', width: '100%' }}>
            <Box className="hero-inbox" sx={{ borderRadius: '22px', bgcolor: 'rgba(17,20,42,.8)', border: `1px solid ${C.lineDark}`, backdropFilter: 'blur(14px)', boxShadow: SHADOW.glow, p: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1.5, py: 1.25 }}>
                <b style={{ fontSize: 15 }}>Inbox</b><Badge tone="dark">4 channels · 1 inbox</Badge>
              </Box>
              {THREADS.slice(0, 5).map((t) => (
                <Box key={t.who} className="hero-row" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: '14px', '&:first-of-type': {}, ':hover': { bgcolor: 'rgba(255,255,255,.04)' } }}>
                  <ChannelDot ch={t.ch} size={34} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><b style={{ fontSize: 14.5 }}>{t.who}</b><span style={{ fontSize: 12, color: 'rgba(226,232,255,.5)' }}>{t.time}</span></Box>
                    <Box sx={{ fontSize: 13.5, color: 'rgba(226,232,255,.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.last}</Box>
                  </Box>
                  {t.unread ? <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: C.teal }} /> : null}
                </Box>
              ))}
            </Box>
            <Box className="hero-chip hero-chip-a" sx={{ position: 'absolute', left: { xs: -6, md: -56 }, top: { xs: -34, md: -38 }, display: 'flex', alignItems: 'center', gap: 1.25, px: 1.75, py: 1.25, borderRadius: '14px', bgcolor: '#fff', color: C.text, boxShadow: SHADOW.float, fontSize: 13 }}>
              <Box sx={{ width: 30, height: 30, borderRadius: '9px', background: GRAD, display: 'grid', placeItems: 'center' }}><Sparkles size={16} color="#fff" /></Box>
              <Box><b>Assistant replied</b><Box sx={{ color: C.muted }}>11:42 pm · website chat</Box></Box>
            </Box>
            <Box className="hero-chip hero-chip-b" sx={{ position: 'absolute', right: { xs: -6, md: -40 }, bottom: { xs: -30, md: '-6%' }, display: 'flex', alignItems: 'center', gap: 1.25, px: 1.75, py: 1.25, borderRadius: '14px', bgcolor: '#fff', color: C.text, boxShadow: SHADOW.float, fontSize: 13 }}>
              <Box sx={{ width: 30, height: 30, borderRadius: '9px', bgcolor: '#CCFBF1', display: 'grid', placeItems: 'center' }}><UserRound size={16} color="#0F766E" /></Box>
              <Box><b>New lead saved</b><Box sx={{ color: C.muted }}>Ananya · from your website</Box></Box>
            </Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 2. channel strip */
function Channels() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.ch-item', { y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.ch-row', start: 'top 90%' } })
  })
  return (
    <Box ref={ref} component="section" sx={{ ...DARK, borderTop: `1px solid ${C.lineDark}`, py: 4 }}>
      <Wrap>
        <Box className="ch-row" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: { xs: 2, md: 5 } }}>
          <Mono sx={{ color: 'rgba(226,232,255,.5)', fontSize: 12.5, letterSpacing: '.08em', textTransform: 'uppercase' }}>Connected today</Mono>
          {(['whatsapp', 'instagram', 'web', 'email'] as Channel[]).map((c) => (
            <Box key={c} className="ch-item" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600, fontSize: 16 }}><ChannelDot ch={c} size={26} />{CHANNEL[c].label}</Box>
          ))}
          <Box className="ch-item" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(226,232,255,.45)', fontWeight: 600, fontSize: 16 }}>SMS <Badge tone="grey">coming soon</Badge></Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 3. sticky product story */
const CHAPTERS: { id: string; I: typeof MessagesSquare; eyebrow: string; title: string; text: string; url: string; screen: ReactNode }[] = [
  { id: 'inbox', I: MessagesSquare, eyebrow: 'One inbox', title: 'WhatsApp, Instagram, website chat and email, side by side.', text: 'Anyone on your team replies from the browser. No more passing one phone around, no more lost DMs.', url: 'KeenVector · Inbox', screen: <InboxMock /> },
  { id: 'ai', I: Bot, eyebrow: 'AI assistant', title: 'Answers at 11 pm, from your own documents.', text: 'Train it on your fees, timings and FAQs. It answers on your website chat and saves the visitor as a lead.', url: 'sites.keenvector.in/sunrise-dental', screen: <AssistantMock /> },
  { id: 'leads', I: Contact, eyebrow: 'Leads and contacts', title: 'Every enquiry in one list, not in screenshots.', text: 'Website forms, chats and DMs land in one place. One contact per person across every channel. Export to CSV any time.', url: 'KeenVector · Leads', screen: <LeadsMock /> },
  { id: 'templates', I: LayoutTemplate, eyebrow: 'WhatsApp templates', title: 'Submit for approval, watch it turn green.', text: 'Write a template, submit it to Meta from the console, and see the status update in place.', url: 'KeenVector · Templates', screen: <TemplatesMock /> }
]

function ProductStory() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    // The frame is CSS sticky (native scroll, no pin-spacer); a chapter crossing the middle swaps the screen.
    // This runs under reduced motion too: the screen still changes, only without the crossfade.
    mm.add({ desktop: '(min-width: 900px)', motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
      const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean }
      if (!desktop) return
      gsap.utils.toArray<HTMLElement>('.ps-ch').forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top center', end: 'bottom center', onToggle: (s) => s.isActive && setActive(i) }))
      if (!motion) return
      gsap.fromTo('.ps-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ps-chapters', start: 'top center', end: 'bottom center', scrub: true } })
      gsap.fromTo('.ps-stage-in', { scale: 0.9, rotateX: 10, y: 40 }, { scale: 1, rotateX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true } })
    })
    return () => mm.revert()
  }, [])
  const frame = (c: (typeof CHAPTERS)[number], i: number, stacked: boolean) => (
    <Box key={c.id} aria-hidden={stacked && i !== active ? true : undefined} sx={stacked ? { position: i === 0 ? 'relative' : 'absolute', inset: 0, opacity: i === active ? 1 : 0, transform: i === active ? 'none' : `translateY(${i < active ? -4 : 4}%) scale(.97)`, transition: 'opacity .6s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)', '@media (prefers-reduced-motion: reduce)': { transition: 'none' } } : {}}>
      <BrowserFrame url={c.url}><Scaled w={1200} h={760}>{c.screen}</Scaled></BrowserFrame>
    </Box>
  )
  return (
    <Box ref={root} component="section" id="product" sx={{ py: { xs: 10, md: 16 } }}>
      <Wrap>
        <SectionHead center eyebrow="The product" title={<>Everything a chat-first business <Box component="span" sx={GRAD_TEXT}>runs on.</Box></>} text="Four things, one login. Scroll through them." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.75fr 1.25fr' }, gap: { xs: 4, md: 8 } }}>
          <Box className="ps-chapters" sx={{ position: 'relative', pl: { md: 4 } }}>
            <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: 0, top: '12vh', bottom: '12vh', width: 2, bgcolor: C.line, borderRadius: 1 }}>
              <Box className="ps-fill" sx={{ position: 'absolute', inset: 0, background: GRAD, transformOrigin: 'top', transform: 'scaleY(0)', borderRadius: 1, '@media (prefers-reduced-motion: reduce)': { transform: 'none' } }} />
            </Box>
            {CHAPTERS.map((c, i) => (
              <Box key={c.id} className="ps-ch" sx={{ minHeight: { md: '78vh' }, display: 'flex', flexDirection: 'column', justifyContent: 'center', mb: { xs: 8, md: 0 }, opacity: { md: i === active ? 1 : 0.35 }, transition: 'opacity .5s' }}>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', display: 'grid', placeItems: 'center', bgcolor: C.indigoSoft, color: C.indigo, mb: 2.5 }}><c.I size={22} /></Box>
                <Eyebrow>{c.eyebrow}</Eyebrow>
                <Display size="md" component="h3">{c.title}</Display>
                <Lead sx={{ mt: 2, fontSize: { xs: 16, md: 17 } }}>{c.text}</Lead>
                <Box sx={{ display: { xs: 'block', md: 'none' }, mt: 4 }}>{frame(c, i, false)}</Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 'calc(50vh - 250px)', alignSelf: 'start', mt: '12vh', perspective: '1400px' }}>
            <Box className="ps-stage-in" sx={{ position: 'relative', transformOrigin: '50% 100%' }}>{CHAPTERS.map((c, i) => frame(c, i, true))}</Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
              {CHAPTERS.map((c, i) => <Box key={c.id} sx={{ height: 6, width: i === active ? 26 : 6, borderRadius: 3, bgcolor: i === active ? C.indigo : C.line, transition: 'width .4s, background-color .4s' }} />)}
            </Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 4. animated flow diagram */
const IN: { ch: Channel; y: number }[] = [{ ch: 'whatsapp', y: 70 }, { ch: 'instagram', y: 170 }, { ch: 'web', y: 270 }, { ch: 'email', y: 370 }]
const OUT = [
  { y: 100, I: Sparkles, t: 'Assistant answers', s: 'website chat, from your documents' },
  { y: 220, I: MessagesSquare, t: 'Your team replies', s: 'from the browser, on the same channel' },
  { y: 340, I: UserRound, t: 'Contact and lead saved', s: 'one record per person' }
]
const HUB = { x: 500, y: 220 }
function Flow() {
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    if (!desktop) {
      gsap.from('.fl-m', { x: -24, autoAlpha: 0, stagger: 0.1, duration: 0.6, scrollTrigger: { trigger: '.fl-mobile', start: 'top 80%' } })
      return
    }
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.fl-svg', start: 'top 75%', end: 'center 45%', scrub: 0.6 } })
    tl.from('.fl-in', { autoAlpha: 0, x: -30, stagger: 0.08, duration: 0.3 })
      .fromTo('.fl-path-in', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.06, duration: 0.6 }, '<0.1')
      .from('.fl-hub', { scale: 0.6, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.35 }, '-=0.15')
      .fromTo('.fl-path-out', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.08, duration: 0.5 })
      .from('.fl-out', { autoAlpha: 0, x: 30, stagger: 0.1, duration: 0.3 }, '<0.2')
  })
  const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`
  return (
    <Box ref={ref} component="section" sx={{ ...DARK, py: { xs: 10, md: 16 }, position: 'relative', overflow: 'hidden' }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(40% 50% at 50% 50%, rgba(79,70,229,.25), transparent 70%)' }} />
      <Wrap sx={{ position: 'relative' }}>
        <SectionHead light center eyebrow="How it fits together" title="Every message lands in one place." text="Customers write wherever they like. You see one conversation per person, and nothing slips through." />
        <Box component="svg" className="fl-svg" viewBox="0 0 1000 440" role="img" aria-label="Messages from WhatsApp, Instagram, website chat and email flow into one KeenVector inbox, where the assistant answers, your team replies and the contact is saved" sx={{ display: { xs: 'none', md: 'block' }, width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <linearGradient id="flg" x1="0" x2="1"><stop offset="0" stopColor={C.blue} /><stop offset=".5" stopColor={C.indigo} /><stop offset="1" stopColor={C.violet} /></linearGradient>
          </defs>
          {IN.map((n) => <path key={n.ch} className="fl-path-in" d={curve(205, n.y, HUB.x - 70, HUB.y)} pathLength={1} fill="none" stroke="url(#flg)" strokeWidth={2.5} strokeDasharray="1" strokeDashoffset={0} opacity={0.9} />)}
          {OUT.map((n) => <path key={n.t} className="fl-path-out" d={curve(HUB.x + 70, HUB.y, 735, n.y)} pathLength={1} fill="none" stroke={C.teal} strokeWidth={2.5} strokeDasharray="1" strokeDashoffset={0} />)}
          {IN.map((n) => (
            <g key={n.ch} className="fl-in">
              <rect x={20} y={n.y - 30} width={185} height={60} rx={16} fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.12)" />
              <circle cx={52} cy={n.y} r={15} fill={CHANNEL[n.ch].color} />
              <text x={78} y={n.y + 5} fill="#fff" fontSize={16} fontWeight={600} fontFamily={FONT.body}>{CHANNEL[n.ch].label}</text>
            </g>
          ))}
          <g className="fl-hub">
            <rect x={HUB.x - 70} y={HUB.y - 70} width={140} height={140} rx={34} fill={C.ink2} stroke="url(#flg)" strokeWidth={2} />
            <image href="./logo-mark.svg" x={HUB.x - 26} y={HUB.y - 44} width={52} height={52} />
            <text x={HUB.x} y={HUB.y + 36} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={650} fontFamily={FONT.body}>One inbox</text>
          </g>
          {OUT.map((n) => (
            <g key={n.t} className="fl-out">
              <rect x={735} y={n.y - 36} width={250} height={72} rx={16} fill="rgba(255,255,255,.05)" stroke="rgba(20,184,166,.4)" />
              <text x={757} y={n.y - 5} fill="#fff" fontSize={16} fontWeight={650} fontFamily={FONT.body}>{n.t}</text>
              <text x={757} y={n.y + 18} fill="rgba(226,232,255,.6)" fontSize={13} fontFamily={FONT.body}>{n.s}</text>
            </g>
          ))}
        </Box>
        <Box className="fl-mobile" sx={{ display: { xs: 'grid', md: 'none' }, gap: 1.5 }}>
          <Box className="fl-m" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>{IN.map((n) => <Box key={n.ch} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 1, borderRadius: '12px', border: `1px solid ${C.lineDark}`, fontWeight: 600, fontSize: 14 }}><ChannelDot ch={n.ch} size={20} />{CHANNEL[n.ch].label}</Box>)}</Box>
          <Box className="fl-m" sx={{ mx: 'auto', width: 2, height: 32, background: GRAD }} />
          <Box className="fl-m" sx={{ mx: 'auto', display: 'flex', alignItems: 'center', gap: 1.5, px: 3, py: 2, borderRadius: '18px', border: '1px solid rgba(124,58,237,.6)', bgcolor: C.ink2, fontWeight: 650 }}><Box component="img" src="./logo-mark.svg" alt="" sx={{ width: 30 }} />One inbox</Box>
          <Box className="fl-m" sx={{ mx: 'auto', width: 2, height: 32, bgcolor: C.teal }} />
          {OUT.map((n) => <Box key={n.t} className="fl-m" sx={{ px: 2, py: 1.5, borderRadius: '14px', border: '1px solid rgba(20,184,166,.4)' }}><b>{n.t}</b><Box sx={{ fontSize: 14, color: 'rgba(226,232,255,.6)' }}>{n.s}</Box></Box>)}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 4b. auto-replies */
// Built in workflow-engine: comment_received (keyword, post), incoming_message, reply_comment,
// private_reply, reply, ask_ai_agent, update_contact, plus the reply-loop guard. Owner OK'd
// advertising these on 2026-12-19; the general workflow builder stays out of public copy.
const AUTO: { id: string; ch: Channel; tab: string; title: string; text: string; phone: ReactNode }[] = [
  { id: 'comments', ch: 'instagram', tab: 'Instagram comments', title: 'Reply under the post, then in their DMs.', text: 'Someone comments "price?". KeenVector answers publicly under the comment and sends them a private DM with the details, in seconds.', phone: <IgPostPhone /> },
  { id: 'dms', ch: 'instagram', tab: 'Instagram DMs', title: 'Greet every new DM straight away.', text: 'Reply to keywords like "price" or "shipping" with your own message, or let the AI assistant answer from your documents.', phone: <ChatPhone biz="kavya.organics" ch="instagram" msgs={[{ t: 'Hi! Is the groundnut oil cold-pressed?' }, { me: true, t: 'Hi Rohan 👋 Yes, wood-pressed in small batches. Want the price list?' }, { t: 'Yes please' }, { me: true, t: '1 L ₹449 · 5 L ₹2,099. Order here: kavya.in/oil' }]} /> },
  { id: 'whatsapp', ch: 'whatsapp', tab: 'WhatsApp', title: 'Answer WhatsApp while the shop is shut.', text: 'Keyword replies for the questions you get every day. Anything else goes to the AI assistant, or waits in the inbox for your team.', phone: <ChatPhone biz="Kavya Organics" ch="whatsapp" msgs={[{ t: 'Do you deliver on Sunday?' }, { me: true, t: 'Yes! Sunday 9 am to 1 pm in Pune. Shall I book a slot for you?' }, { t: 'Yes, 10 am' }]} /> }
]
export function AutoReplies({ dark }: { dark?: boolean }) {
  const [k, setK] = useState(0)
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.ar-tab', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.ar-tabs', start: 'top 85%' } })
    gsap.from('.ar-phone', { y: 80, rotate: -4, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.ar-phone', start: 'top 90%' } })
    gsap.from('.ar-rules', { clipPath: 'inset(10% 6% 90% 6% round 24px)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.ar-rules', start: 'top 85%' } })
    gsap.from('.ar-rules .rl-step', { x: 30, autoAlpha: 0, stagger: 0.12, duration: 0.6, delay: 0.6, scrollTrigger: { trigger: '.ar-rules', start: 'top 85%' } })
  })
  const a = AUTO[k]
  const fg = dark ? '#fff' : C.text
  return (
    <Box ref={ref} component="section" id="auto-replies" sx={{ ...(dark ? DARK : { bgcolor: '#fff' }), py: { xs: 10, md: 16 } }}>
      <Wrap>
        <SectionHead light={dark} eyebrow="Auto-replies" title={<>Answer every DM and comment, <Box component="span" sx={GRAD_TEXT}>even at 2 am.</Box></>} text="Set a reply once. KeenVector sends it on Instagram comments, Instagram DMs and WhatsApp the moment a message arrives." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 340px' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Box className="ar-tabs" role="tablist" aria-label="Auto-reply channels" sx={{ display: 'grid', gap: 1.5 }}>
            {AUTO.map((t, i) => (
              <Box key={t.id} className="ar-tab" component="button" type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)} sx={{ position: 'relative', textAlign: 'left', font: 'inherit', color: fg, cursor: 'pointer', p: { xs: 2.5, md: 3 }, borderRadius: '20px', border: `1px solid ${dark ? C.lineDark : C.line}`, bgcolor: 'transparent', transition: 'border-color .3s', '&:hover': { borderColor: dark ? 'rgba(255,255,255,.25)' : '#C7D2FE' } }}>
                {i === k && <motion.span layoutId="ar-active" transition={{ type: 'spring', stiffness: 380, damping: 34 }} style={{ position: 'absolute', inset: -1, borderRadius: 20, border: `2px solid ${C.indigo}`, background: dark ? 'rgba(79,70,229,.12)' : C.indigoSoft }} />}
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}><ChannelDot ch={t.ch} size={26} /><Mono sx={{ fontSize: 12.5, letterSpacing: '.06em', textTransform: 'uppercase', opacity: 0.7 }}>{t.tab}</Mono></Box>
                  <Typography sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: { xs: 21, md: 24 }, letterSpacing: '-0.03em', lineHeight: 1.15 }}>{t.title}</Typography>
                  <Typography sx={{ mt: 1, fontSize: 15.5, lineHeight: 1.6, color: dark ? 'rgba(226,232,255,.7)' : C.muted }}>{t.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Box className="ar-phone" sx={{ position: 'relative', width: '100%', maxWidth: 300, mx: 'auto' }}>
            <PhoneFrame>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={a.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>{a.phone}</motion.div>
              </AnimatePresence>
            </PhoneFrame>
            <Box sx={{ position: 'absolute', right: { xs: -4, md: -36 }, top: '42%', display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 1, borderRadius: '12px', bgcolor: '#fff', color: C.text, boxShadow: SHADOW.float, fontSize: 13, fontWeight: 600 }}><Zap size={15} color={C.indigo} /> Sent automatically</Box>
          </Box>
        </Box>
        <Box className="ar-rules" sx={{ mt: { xs: 8, md: 12 } }}><BrowserFrame url="KeenVector · Auto-replies"><Scaled w={1200} h={760}><RulesMock /></Scaled></BrowserFrame></Box>
        <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: { xs: 1.5, md: 4 }, fontSize: 14.5, color: dark ? 'rgba(226,232,255,.75)' : C.muted }}>
          {['Reply by keyword, or on any post', 'Hand anything else to the AI assistant', 'Stops by itself if another bot keeps answering back'].map((t) => <Box key={t} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Check size={16} color={C.teal} />{t}</Box>)}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 4c. Meta Tech Provider (words only: no Meta logo, no badge) */
export function TechProvider() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.tp-in > *', { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.tp-in', start: 'top 80%' } })
  })
  return (
    <Box ref={ref} component="section" sx={{ ...DARK, py: { xs: 9, md: 12 }, borderTop: `1px solid ${C.lineDark}`, borderBottom: `1px solid ${C.lineDark}` }}>
      <Wrap>
        <Box className="tp-in" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
          <Box>
            <Eyebrow light>Meta Tech Provider</Eyebrow>
            <Display light size="md">Connect WhatsApp and Instagram yourself, through Meta's own signup.</Display>
          </Box>
          <Box sx={{ display: 'grid', gap: 2 }}>
            {[['No reseller in between', "KeenVector is a Meta Tech Provider, so you link your accounts inside the console in a few clicks."], ['Your number stays yours', 'The WhatsApp Business account is created in your name. You own it, not us.'], ['Official APIs only', 'Messages go through the WhatsApp Business Platform and the Instagram API. No unofficial apps.']].map(([t, s]) => (
              <Box key={t} sx={{ display: 'flex', gap: 1.5 }}><Box sx={{ mt: 0.25 }}><ShieldCheck size={20} color={C.teal} /></Box><Box><b>{t}</b><Box sx={{ color: 'rgba(226,232,255,.7)', mt: 0.5, lineHeight: 1.6 }}>{s}</Box></Box></Box>
            ))}
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 5. horizontal use cases */
export const USES: { kind: string; biz: string; ch: Channel; uses: string; msgs: { me?: boolean; t: string }[] }[] = [
  { kind: 'D2C brands', biz: 'Kavya Organics', ch: 'instagram', uses: 'Instagram DMs and WhatsApp in one inbox', msgs: [{ t: 'Do you ship to Indore?' }, { me: true, t: 'Yes! 3 to 5 days. Want the link to the 1 L oil?' }, { t: 'Yes please 🙌' }] },
  { kind: 'Clinics', biz: 'Sunrise Dental Clinic', ch: 'web', uses: 'AI assistant on the clinic website', msgs: [{ t: 'Are you open on Sunday?' }, { me: true, t: 'Sunday 10 am to 1 pm. Shall the clinic call you to book?' }, { t: 'Yes, 98765 43210' }] },
  { kind: 'Coaching institutes', biz: 'Apex Coaching', ch: 'whatsapp', uses: 'Enquiries from ads, answered on WhatsApp', msgs: [{ t: 'When does the weekend batch start?' }, { me: true, t: '6 January. Shall I send the brochure with fees?' }, { t: 'Please do' }] },
  { kind: 'Real estate', biz: 'Urban Nest Realty', ch: 'whatsapp', uses: 'Leads from the website, followed up by the team', msgs: [{ t: 'Is the 2BHK in Wakad still available?' }, { me: true, t: 'It is. Site visit on Saturday at 11?' }, { t: 'Saturday works' }] },
  { kind: 'Local shops', biz: 'Mehta Electricals', ch: 'email', uses: 'Email and WhatsApp orders in one place', msgs: [{ t: 'Need 20 LED panels for our office. Quote?' }, { me: true, t: 'Sending a quote today, with delivery on Friday.' }] }
]
function UseCases() {
  const ref = useScrollScene<HTMLElement>(({ desktop, root }) => {
    if (!desktop) return
    // Section grows by the row's overflow; its content is CSS sticky, so there is no pin-spacer and no
    // position:fixed swap. Vertical scroll then moves the row sideways.
    const view = root.querySelector<HTMLElement>('.uc-view')!
    const track = root.querySelector<HTMLElement>('.uc-track')!
    const dist = () => Math.max(0, track.offsetWidth - view.clientWidth)
    const size = () => { root.style.height = `${window.innerHeight + dist()}px` }
    root.classList.add('is-sticky')
    size()
    ScrollTrigger.addEventListener('refreshInit', size)
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    gsap.utils.toArray<HTMLElement>('.uc-phone').forEach((el, i) => gsap.fromTo(el, { y: i % 2 ? 30 : -30 }, { y: i % 2 ? -30 : 30, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } }))
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', size)
      root.classList.remove('is-sticky')
      root.style.height = ''
    }
  })
  return (
    <Box ref={ref} component="section" id="use-cases" sx={{ bgcolor: '#EEF0F8', overflow: 'clip', '&.is-sticky .uc-sticky': { position: 'sticky', top: 0, height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 0, pt: 10 }, '&.is-sticky .uc-view': { overflow: 'hidden' } }}>
      <Box className="uc-sticky" sx={{ py: { xs: 10, md: 14 }, boxSizing: 'border-box' }}>
        <Wrap><SectionHead eyebrow="Who it is for" title="Built for businesses that sell over chat." text="Example conversations from the kinds of businesses KeenVector is made for." /></Wrap>
        <Box className="uc-view" sx={{ overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, mt: { xs: -2, md: -4 } }}>
          <Box className="uc-track" sx={{ display: 'flex', gap: 3, width: 'max-content', px: { xs: 2.5, md: 'max(40px, calc((100vw - 1240px) / 2 + 40px))' }, py: 4 }}>
            {USES.map((u) => (
              <Box key={u.kind} sx={{ width: { xs: '84vw', sm: 480 }, maxWidth: 480, scrollSnapAlign: 'center', display: 'grid', gridTemplateColumns: { xs: '150px 1fr', sm: '190px 1fr' }, gap: 2.5, alignItems: 'center', bgcolor: '#fff', borderRadius: '24px', p: 2.5, boxShadow: SHADOW.card }}>
                <Box className="uc-phone"><PhoneFrame sx={{ borderRadius: '26px', p: '6px' }}><ChatPhone biz={u.biz} ch={u.ch} msgs={u.msgs} /></PhoneFrame></Box>
                <Box>
                  <ChannelDot ch={u.ch} size={28} />
                  <Typography sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: 24, letterSpacing: '-0.03em', mt: 1.5, lineHeight: 1.1 }}>{u.kind}</Typography>
                  <Typography sx={{ color: C.muted, fontSize: 14.5, mt: 1, lineHeight: 1.5 }}>{u.uses}</Typography>
                  <Typography sx={{ color: C.muted, fontSize: 12, mt: 1.5, fontFamily: FONT.mono }}>Example: {u.biz}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

/* ------------------------------------------------------------------ 6. website builder */
export function WebsiteBuilder() {
  const [name, setName] = useState('')
  const [k, setK] = useState(0)
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) || 'your-business'
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.wb-frame', { clipPath: 'inset(8% 8% 92% 8% round 24px)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.wb-frame', start: 'top 80%' } })
    gsap.from('.wb-ctl > *', { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.7, scrollTrigger: { trigger: '.wb-ctl', start: 'top 85%' } })
  })
  return (
    <Box ref={ref} component="section" id="website" sx={{ py: { xs: 10, md: 16 } }}>
      <Wrap>
        <SectionHead eyebrow="Website builder" title={<>No website? <Box component="span" sx={GRAD_TEXT}>Publish one in minutes.</Box></>} text="A branded site with your assistant and a lead form built in. Type your business name and pick a colour." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.36fr .64fr' }, gap: { xs: 4, md: 6 }, alignItems: 'start' }}>
          <Box className="wb-ctl" sx={{ display: 'grid', gap: 3 }}>
            <TextField label="Your business name" placeholder="Sunrise Dental Clinic" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" slotProps={{ htmlInput: { maxLength: 32 } }} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '14px', bgcolor: '#fff' } }} />
            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1.5 }}>Colour</Typography>
              <Box role="radiogroup" aria-label="Website colour" sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                {SITE_THEMES.map((t, i) => (
                  <Box key={t.name} component="button" type="button" role="radio" aria-checked={i === k} aria-label={t.name} onClick={() => setK(i)} sx={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', border: 0, p: 0, cursor: 'pointer', bgcolor: t.primary }}>
                    {i === k && <motion.span layoutId="wb-ring" transition={{ type: 'spring', stiffness: 500, damping: 34 }} style={{ position: 'absolute', inset: -5, borderRadius: '50%', border: `2px solid ${C.text}` }} />}
                  </Box>
                ))}
              </Box>
            </Box>
            <Box sx={{ display: 'grid', gap: 1.25 }}>
              {['Lead form saves straight to Leads', 'Your AI assistant on every page', 'Published at your own address'].map((t) => <Box key={t} sx={{ display: 'flex', gap: 1.25, alignItems: 'center', fontWeight: 500 }}><Check size={18} color={C.teal} />{t}</Box>)}
            </Box>
          </Box>
          <Box className="wb-frame"><BrowserFrame url={`sites.keenvector.in/${slug}`}><Scaled w={1200} h={760}><WebsiteMock name={name} theme={SITE_THEMES[k]} /></Scaled></BrowserFrame></Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 7. developers */
const CODE: [string, string][] = [
  ['c', '# send a WhatsApp message'],
  ['', 'curl https://api.keenvector.in/v1/messages \\'],
  ['', '  -H "Authorization: Bearer kv_live_…" \\'],
  ['', '  -H "Idempotency-Key: order-4471-shipped" \\'],
  ['', "  -d '{"],
  ['k', '    "channel": "whatsapp",'],
  ['k', '    "to": "919876543210",'],
  ['k', '    "body": "Hi! Your order #4471 has shipped."'],
  ['', "  }'"],
  ['', ''],
  ['c', '# 202 Accepted'],
  ['ok', '{ "id": "msg_01J…", "status": "QUEUED" }']
]
export function Developers() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.dv-line', { autoAlpha: 0, x: -12, stagger: 0.06, duration: 0.4, ease: 'power2.out', scrollTrigger: { trigger: '.dv-code', start: 'top 75%' } })
    gsap.from('.dv-copy > *', { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: '.dv-copy', start: 'top 80%' } })
  })
  const color = { c: 'rgba(226,232,255,.4)', k: '#A5B4FC', ok: '#5EEAD4', '': '#E2E8FF' }
  return (
    <Box ref={ref} component="section" id="developers" sx={{ ...DARK, py: { xs: 10, md: 16 } }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.8fr 1.2fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Box className="dv-copy">
            <Eyebrow light>For developers</Eyebrow>
            <Display light size="md">One API call to send. Keys, idempotency and docs you can try.</Display>
            <Lead light sx={{ mt: 3 }}>The Message API takes an API key and an Idempotency-Key, so a retry never sends twice. The docs' Try it button sends a real WhatsApp message.</Lead>
            <Box sx={{ mt: 4 }}><Btn kind="ghostLight" href="https://docs.keenvector.in">Read the docs</Btn></Box>
          </Box>
          <Box className="dv-code" sx={{ borderRadius: '18px', bgcolor: '#070916', border: `1px solid ${C.lineDark}`, boxShadow: SHADOW.glow, overflow: 'hidden' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, height: 42, borderBottom: `1px solid ${C.lineDark}`, color: 'rgba(226,232,255,.6)', fontSize: 13 }}><Code2 size={16} /> <Mono>send-message.sh</Mono></Box>
            <Box component="pre" sx={{ m: 0, p: { xs: 2, md: 3 }, fontFamily: FONT.mono, fontSize: { xs: 11.5, md: 14 }, lineHeight: 1.75, overflowX: 'auto' }}>
              {CODE.map(([k, l], i) => <Box key={i} component="span" className="dv-line" sx={{ display: 'block', color: color[k as keyof typeof color], minHeight: '1.75em' }}>{l}</Box>)}
            </Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 8. getting started */
const STEPS = [
  { t: 'Sign up', s: 'With Google or Facebook, in one click.' },
  { t: 'Connect your channels', s: "WhatsApp and Instagram through Meta's own signup. No paperwork by email." },
  { t: 'Get templates approved', s: 'Submit from the console and watch the status.' },
  { t: 'Reply from one inbox', s: 'Invite your team. Add the assistant to your website.' }
]
export function Steps() {
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    gsap.from('.st-step', { y: 40, autoAlpha: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.st-steps', start: 'top 75%' } })
    gsap.fromTo('.st-line', { [desktop ? 'scaleX' : 'scaleY']: 0 }, { [desktop ? 'scaleX' : 'scaleY']: 1, ease: 'none', scrollTrigger: { trigger: '.st-steps', start: 'top 70%', end: 'bottom 55%', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" sx={{ py: { xs: 10, md: 16 }, bgcolor: '#fff' }}>
      <Wrap>
        <SectionHead center eyebrow="Getting started" title="Set up in an afternoon." text="No developer needed for the inbox, the assistant or the website." />
        <Box className="st-steps" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 5, md: 4 }, pl: { xs: 6, md: 0 }, pt: { md: 6 } }}>
          <Box aria-hidden sx={{ position: 'absolute', bgcolor: C.line, left: { xs: 17, md: 0 }, top: { xs: 0, md: 17 }, bottom: { xs: 0, md: 'auto' }, width: { xs: 2, md: '100%' }, height: { md: 2 } }}>
            <Box className="st-line" sx={{ position: 'absolute', inset: 0, background: GRAD, transformOrigin: { xs: 'top', md: 'left' }, '@media (prefers-reduced-motion: no-preference)': { transform: { xs: 'scaleY(0)', md: 'scaleX(0)' } } }} />
          </Box>
          {STEPS.map((s, i) => (
            <Box key={s.t} className="st-step" sx={{ position: 'relative' }}>
              <Box sx={{ position: { xs: 'absolute', md: 'relative' }, left: { xs: -55, md: 0 }, top: 0, width: 36, height: 36, borderRadius: '50%', background: GRAD, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: FONT.mono, fontSize: 13, fontWeight: 600, mt: { md: -6 }, mb: { md: 3 }, boxShadow: '0 0 0 6px #fff' }}>0{i + 1}</Box>
              <Typography sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: 22, letterSpacing: '-0.03em', mb: 1 }}>{s.t}</Typography>
              <Typography sx={{ color: C.muted, lineHeight: 1.6 }}>{s.s}</Typography>
            </Box>
          ))}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 9. final CTA */
export function FinalCta() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.cta-card', { scale: 0.92, autoAlpha: 0, y: 60, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.cta-card', start: 'top 85%' } })
    gsap.to('.cta-glow', { xPercent: 20, ease: 'none', scrollTrigger: { trigger: '.cta-card', start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Wrap>
        <Box className="cta-card" sx={{ ...DARK, position: 'relative', overflow: 'hidden', borderRadius: { xs: '28px', md: '40px' }, px: { xs: 3, md: 10 }, py: { xs: 8, md: 12 }, textAlign: 'center' }}>
          <Box className="cta-glow" aria-hidden sx={{ position: 'absolute', inset: '-20%', background: 'radial-gradient(40% 50% at 30% 50%, rgba(37,99,235,.5), transparent 70%), radial-gradient(35% 45% at 70% 50%, rgba(124,58,237,.5), transparent 70%)' }} />
          <Box sx={{ position: 'relative' }}>
            <Display light size="lg" sx={{ maxWidth: 820, mx: 'auto' }}>Every conversation, one inbox. Starting today.</Display>
            <Lead light sx={{ mt: 3, mx: 'auto' }}>Sign up with Google or Facebook and connect WhatsApp in the same sitting.</Lead>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap', mt: 5 }}>
              <Btn kind="light" href="#/">Get started</Btn>
              <Btn kind="ghostLight" arrow={false} href="#/">Talk to us on WhatsApp</Btn>
            </Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <Channels />
      <ProductStory />
      <Flow />
      <AutoReplies />
      <TechProvider />
      <UseCases />
      <WebsiteBuilder />
      <Developers />
      <Steps />
      <FinalCta />
    </>
  )
}
