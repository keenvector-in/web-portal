// Drawn product screens (fixed 1200x760, scaled like pictures) from the approved design prototype.
import type { ReactNode } from 'react'
import { Box, Typography } from './sx'
import { Bot, Check, FileText, Inbox, LayoutTemplate, Megaphone, Send, Sparkles, Users, Globe, UserRound, Contact, Settings, Zap, Heart, MessageCircle, Upload, ShieldCheck } from '@keenvector/kvcl'
import { C, FONT, GRAD } from './tokens'
import { motion } from 'motion/react'
import { Badge, CHANNEL, ChannelDot, type Channel } from './ui'
import { Dots, pop } from './live/Shell'

// Product screens drawn at a fixed design size (1200 × 760) and scaled by <Scaled>. Sample data only:
// every business, person, number and message below is made up for the prototype.

export const THREADS: { who: string; ch: Channel; last: string; time: string; unread?: number }[] = [
  { who: 'Priya Nair', ch: 'whatsapp', last: 'Is the 250 g pack back in stock?', time: '2m', unread: 2 },
  { who: '@rohan.makes', ch: 'instagram', last: 'Do you ship to Indore?', time: '9m', unread: 1 },
  { who: 'Website visitor', ch: 'web', last: 'Assistant: Yes, COD is available…', time: '14m' },
  { who: 'Arjun Mehta', ch: 'email', last: 'Re: Bulk order for our office', time: '1h' },
  { who: 'Sneha Kulkarni', ch: 'whatsapp', last: 'Thank you! Received it today 🙏', time: '3h' },
  { who: '@thefoodiegirl', ch: 'instagram', last: 'Loved the new flavour!', time: '5h' }
]

const NAV = [
  { I: Inbox, l: 'Inbox', id: 'inbox' },
  { I: Contact, l: 'Contacts', id: 'contacts' },
  { I: UserRound, l: 'Leads', id: 'leads' },
  { I: LayoutTemplate, l: 'Templates', id: 'templates' },
  { I: Zap, l: 'Auto-replies', id: 'auto' },
  { I: Megaphone, l: 'Campaigns', id: 'campaigns' },
  { I: Globe, l: 'Website', id: 'website' },
  { I: Bot, l: 'AI assistant', id: 'ai' },
  { I: Settings, l: 'Settings', id: 'settings' }
]

/** The console chrome: left rail + top bar, `active` highlights a nav item. */
function Console({ active, title, children, actions }: { active: string; title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <Box sx={{ width: 1200, height: 760, display: 'flex', bgcolor: '#F7F8FC', color: C.text, fontFamily: FONT.body, fontSize: 14 }}>
      <Box sx={{ width: 210, bgcolor: C.ink, color: 'rgba(255,255,255,.7)', p: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1, mb: 2.5, mt: 0.5 }}>
          <Box component="img" src="/brand/logo-mark.svg" alt="" sx={{ width: 26, height: 26 }} />
          <b style={{ color: '#fff', fontSize: 16, letterSpacing: '-0.02em' }}>Kavya Organics</b>
        </Box>
        {NAV.map(({ I, l, id }) => (
          <Box key={id} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.25, py: 1, borderRadius: '10px', fontWeight: 500, ...(id === active ? { bgcolor: 'rgba(255,255,255,.08)', color: '#fff' } : {}) }}>
            <I size={17} />{l}
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Box sx={{ height: 60, px: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${C.line}`, bgcolor: '#fff' }}>
          <b style={{ fontSize: 18, letterSpacing: '-0.02em' }}>{title}</b>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>{actions}</Box>
        </Box>
        <Box sx={{ flex: 1, minHeight: 0, display: 'flex' }}>{children}</Box>
      </Box>
    </Box>
  )
}

/** The business's website with the AI assistant open, answering after hours from its documents. */
export function AssistantMock() {
  return (
    <Box sx={{ width: 1200, height: 760, position: 'relative', bgcolor: '#FFFBF5', fontFamily: FONT.body, color: C.text, overflow: 'hidden' }}>
      <Box sx={{ height: 72, px: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F0E8DC' }}>
        <b style={{ fontSize: 22, letterSpacing: '-0.02em' }}>Sunrise Dental Clinic</b>
        <Box sx={{ display: 'flex', gap: 4, fontWeight: 500 }}><span>Treatments</span><span>Doctors</span><span>Fees</span><span>Contact</span></Box>
      </Box>
      <Box sx={{ px: 6, pt: 10, maxWidth: 560 }}>
        <Typography sx={{ fontFamily: FONT.display, fontSize: 56, fontWeight: 650, letterSpacing: '-0.04em', lineHeight: 1.02 }}>Gentle dental care in Baner, Pune</Typography>
        <Typography sx={{ mt: 2.5, color: C.muted, fontSize: 18, lineHeight: 1.6 }}>Cleaning, fillings, braces and root canals. Book a visit or ask us anything.</Typography>
        <Box sx={{ mt: 4, display: 'inline-block', bgcolor: '#0F766E', color: '#fff', px: 3.5, py: 1.6, borderRadius: '12px', fontWeight: 600 }}>Book a visit</Box>
      </Box>
      <Box className="as-widget" sx={{ position: 'absolute', right: 40, bottom: 34, width: 380, bgcolor: '#fff', borderRadius: '22px', boxShadow: '0 30px 80px -20px rgba(14,18,38,.35)', overflow: 'hidden', border: `1px solid ${C.line}` }}>
        <Box sx={{ background: GRAD, color: '#fff', px: 2.5, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: 'rgba(255,255,255,.2)', display: 'grid', placeItems: 'center' }}><Sparkles size={18} /></Box>
          <Box><b>Sunrise assistant</b><Box sx={{ fontSize: 12, opacity: 0.85 }}>Answers from the clinic's own documents</Box></Box>
        </Box>
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1.25, bgcolor: '#F8F9FD', fontSize: 14 }}>
          <Box className="as-msg" sx={{ alignSelf: 'flex-end', bgcolor: C.indigo, color: '#fff', px: 1.75, py: 1, borderRadius: '14px 14px 4px 14px', maxWidth: '80%' }}>How much is teeth cleaning? Are you open Sunday?</Box>
          <Box className="as-msg" sx={{ alignSelf: 'flex-start', bgcolor: '#fff', px: 1.75, py: 1.1, borderRadius: '14px 14px 14px 4px', maxWidth: '86%', border: `1px solid ${C.line}` }}>
            Scaling and polishing is ₹1,200. We're open Sunday 10 am to 1 pm. Would you like us to call you to book?
            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 12, color: C.muted }}><FileText size={13} /> From: Fees and timings.pdf</Box>
          </Box>
          <Box className="as-msg" sx={{ alignSelf: 'flex-end', bgcolor: C.indigo, color: '#fff', px: 1.75, py: 1, borderRadius: '14px 14px 4px 14px' }}>Yes, 98765 43210</Box>
          <Box className="as-msg" sx={{ alignSelf: 'center', display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 12.5, fontWeight: 600, color: '#0F766E', bgcolor: '#CCFBF1', px: 1.5, py: 0.6, borderRadius: 99 }}><Check size={14} /> Saved as a lead for the clinic</Box>
        </Box>
        <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 1, borderTop: `1px solid ${C.line}`, color: C.muted, fontSize: 14 }}>Type a message… <Box sx={{ flex: 1 }} /><Send size={16} color={C.indigo} /></Box>
      </Box>
      <Box sx={{ position: 'absolute', left: 48, bottom: 40, display: 'flex', alignItems: 'center', gap: 1, bgcolor: C.ink, color: '#fff', px: 2, py: 1, borderRadius: 99, fontSize: 13, fontFamily: FONT.mono }}>🌙 11:42 pm · clinic closed</Box>
    </Box>
  )
}

export type SiteTheme = { name: string; primary: string; soft: string }
export const SITE_THEMES: SiteTheme[] = [
  { name: 'Indigo', primary: '#4F46E5', soft: '#EEF0FF' },
  { name: 'Teal', primary: '#0F766E', soft: '#CCFBF1' },
  { name: 'Rose', primary: '#E11D48', soft: '#FFE4E6' },
  { name: 'Amber', primary: '#B45309', soft: '#FEF3C7' },
  { name: 'Slate', primary: '#334155', soft: '#E2E8F0' }
]

/** A published tenant website: hero, services, lead form and the chat bubble, re-skinned live. */
export function WebsiteMock({ name, theme }: { name: string; theme: SiteTheme }) {
  const t = { transition: 'background-color .45s, color .45s, border-color .45s' }
  return (
    <Box sx={{ width: 1200, height: 760, bgcolor: '#fff', fontFamily: FONT.body, color: C.text, position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ height: 70, px: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${C.line}` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box sx={{ width: 34, height: 34, borderRadius: '10px', bgcolor: theme.primary, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, ...t }}>{(name.trim()[0] || 'Y').toUpperCase()}</Box>
          <b style={{ fontSize: 20, letterSpacing: '-0.02em' }}>{name.trim() || 'Your Business'}</b>
        </Box>
        <Box sx={{ display: 'flex', gap: 4, fontWeight: 500, color: C.muted }}><span>About</span><span>Services</span><span>FAQ</span><Box component="span" sx={{ color: theme.primary, ...t }}>Contact</Box></Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 5, px: 6, py: 6, bgcolor: theme.soft, ...t }}>
        <Box>
          <Typography sx={{ fontFamily: FONT.display, fontSize: 58, fontWeight: 650, letterSpacing: '-0.045em', lineHeight: 1 }}>Questions answered, day or night.</Typography>
          <Typography sx={{ mt: 2.5, color: C.muted, fontSize: 18, lineHeight: 1.6, maxWidth: 480 }}>Tell us what you need. Our assistant replies right away and our team calls you back.</Typography>
          <Box sx={{ mt: 4, display: 'flex', gap: 1.5 }}>
            <Box sx={{ bgcolor: theme.primary, color: '#fff', px: 3.5, py: 1.6, borderRadius: '12px', fontWeight: 600, ...t }}>Get a callback</Box>
            <Box sx={{ border: `1.5px solid ${theme.primary}`, color: theme.primary, px: 3.5, py: 1.5, borderRadius: '12px', fontWeight: 600, ...t }}>Chat with us</Box>
          </Box>
        </Box>
        <Box sx={{ bgcolor: '#fff', borderRadius: '20px', p: 3, boxShadow: '0 20px 50px -20px rgba(14,18,38,.25)', display: 'grid', gap: 1.5, alignContent: 'start' }}>
          <b style={{ fontSize: 18 }}>Request a callback</b>
          {['Your name', 'Phone number', 'What do you need?'].map((f) => <Box key={f} sx={{ height: 44, borderRadius: '10px', border: `1px solid ${C.line}`, px: 1.5, display: 'flex', alignItems: 'center', color: C.muted }}>{f}</Box>)}
          <Box sx={{ height: 46, borderRadius: '10px', bgcolor: theme.primary, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 600, ...t }}>Send</Box>
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, px: 6, py: 4 }}>
        {['Consultation', 'Same-week service', 'Clear pricing'].map((s) => (
          <Box key={s} sx={{ p: 2.5, borderRadius: '16px', border: `1px solid ${C.line}` }}>
            <Box sx={{ width: 36, height: 36, borderRadius: '10px', bgcolor: theme.soft, mb: 1.5, ...t }} />
            <b>{s}</b>
            <Box sx={{ mt: 1, height: 8, width: '80%', borderRadius: 4, bgcolor: '#EEF0F5' }} />
            <Box sx={{ mt: 0.75, height: 8, width: '55%', borderRadius: 4, bgcolor: '#EEF0F5' }} />
          </Box>
        ))}
      </Box>
      <Box sx={{ position: 'absolute', right: 32, bottom: 28, width: 60, height: 60, borderRadius: '50%', bgcolor: theme.primary, color: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 14px 30px -10px rgba(0,0,0,.4)', ...t }}><Sparkles size={26} /></Box>
    </Box>
  )
}

/** A phone showing one chat. With `shown`, only that many messages are there yet and new ones pop in. */
export function ChatPhone({ biz, ch, msgs, shown, typing }: { biz: string; ch: Channel; msgs: { me?: boolean; t: string }[]; shown?: number; typing?: boolean }) {
  const wa = ch === 'whatsapp'
  return (
    <Box sx={{ width: '100%', aspectRatio: '9 / 16', display: 'flex', flexDirection: 'column', bgcolor: wa ? '#EFEAE2' : '#fff', fontFamily: FONT.body, fontSize: 13 }}>
      <Box sx={{ pt: 4.5, pb: 1.25, px: 1.75, display: 'flex', alignItems: 'center', gap: 1, bgcolor: wa ? C.waDeep : '#fff', color: wa ? '#fff' : C.text, borderBottom: wa ? 0 : `1px solid ${C.line}` }}>
        <ChannelDot ch={ch} size={26} />
        <Box sx={{ minWidth: 0 }}><b style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{biz}</b><Box sx={{ fontSize: 11, opacity: 0.75 }}>{CHANNEL[ch].label}</Box></Box>
      </Box>
      <Box sx={{ flex: 1, p: 1.5, display: 'flex', flexDirection: 'column', gap: 1, justifyContent: 'flex-end' }}>
        {msgs.slice(0, shown).map((m, i) => (
          <Box key={i} component={shown === undefined ? 'div' : motion.div} {...(shown === undefined ? {} : pop)} sx={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '82%', px: 1.4, py: 0.9, lineHeight: 1.4, borderRadius: m.me ? '12px 12px 3px 12px' : '12px 12px 12px 3px', bgcolor: m.me ? (wa ? C.waBubble : C.indigo) : wa ? '#fff' : '#F1F2F8', color: m.me && !wa ? '#fff' : C.text }}>{m.t}</Box>
        ))}
        {typing ? <Box sx={{ alignSelf: 'flex-end', px: 1.4, py: 0.4, borderRadius: '12px', bgcolor: wa ? C.waBubble : C.indigo, color: wa ? C.text : '#fff' }}><Dots /></Box> : null}
      </Box>
    </Box>
  )
}

/** An Instagram post with a comment, the public auto-reply under it, and the private DM it sent,
 * appearing one by one as `shown` goes from 0 to 3. Each keeps its place while hidden. */
export function IgPostPhone({ handle = 'kavya.organics', shown = 3 }: { handle?: string; shown?: number }) {
  const at = (n: number) => ({ component: motion.div, initial: false, animate: shown >= n ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.96 }, transition: shown >= n ? pop.transition : { duration: 0.2 } })
  const av = (c: string, l: string) => <Box sx={{ width: 26, height: 26, borderRadius: '50%', bgcolor: c, display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700, flex: 'none' }}>{l}</Box>
  return (
    <Box sx={{ width: '100%', aspectRatio: '9 / 17', bgcolor: '#fff', fontFamily: FONT.body, fontSize: 12.5, display: 'flex', flexDirection: 'column', color: C.text }}>
      <Box sx={{ pt: 4.5, px: 1.5, pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box sx={{ p: '2px', borderRadius: '50%', background: 'linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)' }}><Box sx={{ border: '2px solid #fff', borderRadius: '50%' }}>{av('#FDE68A', 'K')}</Box></Box>
        <b>{handle}</b>
      </Box>
      <Box sx={{ aspectRatio: '1', background: 'linear-gradient(135deg,#FDE68A,#F59E0B 60%,#B45309)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: FONT.display, fontWeight: 650, fontSize: 22, letterSpacing: '-0.03em', textAlign: 'center', px: 2 }}>Cold-pressed groundnut oil · back in stock</Box>
      <Box sx={{ display: 'flex', gap: 1.5, px: 1.5, py: 1 }}><Heart size={18} /><MessageCircle size={18} /><Send size={18} /></Box>
      <Box sx={{ px: 1.5, display: 'grid', gap: 1 }}>
        <Box {...at(1)} className="ig-c1" sx={{ display: 'flex', gap: 1 }}>{av('#C7D2FE', 'R')}<Box><b>rohan.makes</b> Price for 1 L? 😍</Box></Box>
        <Box {...at(2)} className="ig-c2" sx={{ display: 'flex', gap: 1, ml: 4 }}>{av('#FDE68A', 'K')}<Box><b>{handle}</b> Sent you the details in DM 💌</Box></Box>
      </Box>
      <Box {...at(3)} className="ig-dm" sx={{ mt: 'auto', m: 1.25, p: 1.25, borderRadius: '14px', bgcolor: '#F3F4F8', display: 'grid', gap: 0.75 }}>
        <Box sx={{ fontSize: 11, color: C.muted, display: 'flex', alignItems: 'center', gap: 0.5 }}><Zap size={12} color={C.indigo} /> Private reply, sent automatically</Box>
        <Box sx={{ bgcolor: C.indigo, color: '#fff', px: 1.25, py: 0.9, borderRadius: '12px 12px 3px 12px', lineHeight: 1.4 }}>Hi Rohan! The 1 L bottle is ₹449. Tap to order: kavya.in/oil</Box>
      </Box>
    </Box>
  )
}

const RULES: { on: boolean; ch: Channel; name: string; when: string }[] = [
  { on: true, ch: 'instagram', name: 'Price comments', when: 'Comment contains "price", "cost" or "how much"' },
  { on: true, ch: 'instagram', name: 'DM greeting', when: 'First DM from a new contact' },
  { on: true, ch: 'whatsapp', name: 'AI answers', when: 'Any other WhatsApp question, answered from your documents' },
  { on: true, ch: 'whatsapp', name: 'Order status', when: 'Message contains "order" or "track"' },
  { on: false, ch: 'instagram', name: 'Giveaway entries', when: 'Comment on the Diwali post' }
]

type RuleStep = [I: typeof Zap, t: string, s: string, tone: string]
const OPENED: { sub: string; steps: RuleStep[] }[] = [
  { sub: 'Instagram · on all posts', steps: [
    [MessageCircle, 'When someone comments', 'Comment contains "price", "cost" or "how much"', C.ig],
    [MessageCircle, 'Reply under the comment', '"Sent you the details in DM 💌"', C.indigo],
    [Send, 'Send a private DM', '"Hi {{first_name}}! The 1 L bottle is ₹449…"', C.indigo]] },
  { sub: 'Instagram · direct messages', steps: [
    [MessageCircle, 'When a DM arrives', 'First DM from a new contact', C.ig],
    [Send, 'Send a reply', '"Hi {{first_name}} 👋 Want the price list?"', C.indigo]] },
  { sub: 'WhatsApp · every other message', steps: [
    [MessageCircle, 'When a WhatsApp message arrives', 'No keyword reply matched', C.wa],
    [Bot, 'Ask the AI assistant', 'Answers from your documents', C.indigo],
    [Send, 'Send the reply', 'On WhatsApp, in the same chat', C.indigo]] }
]

/** The auto-replies console: rule list, and rule `open` with its trigger and actions. The first `lit`
 * steps are marked as done, in time with the phone above it. */
export function RulesMock({ open = 0, lit = 0 }: { open?: number; lit?: number }) {
  const o = OPENED[open]
  const step = ([I, t, s, tone]: RuleStep, on: boolean) => (
    <Box className="rl-step" sx={{ display: 'flex', transition: 'border-color .3s, background-color .3s', gap: 1.5, alignItems: 'flex-start', p: 1.75, borderRadius: '12px', border: `1px solid ${on ? C.indigo : C.line}`, bgcolor: on ? C.indigoSoft : '#fff' }}>
      <Box sx={{ width: 34, height: 34, borderRadius: '10px', bgcolor: tone, color: '#fff', display: 'grid', placeItems: 'center', flex: 'none' }}><I size={17} /></Box>
      <Box><b>{t}</b><Box sx={{ color: C.muted, fontSize: 13.5, mt: 0.25 }}>{s}</Box></Box>
      {on ? <Box component={motion.div} {...pop} sx={{ ml: 'auto', alignSelf: 'center', color: C.indigo }}><Check size={20} /></Box> : null}
    </Box>
  )
  const link = <Box sx={{ width: 2, height: 16, bgcolor: C.line, ml: 3.25 }} />
  return (
    <Console active="auto" title="Auto-replies" actions={<Box sx={{ px: 1.75, py: 0.9, borderRadius: '10px', bgcolor: C.indigo, color: '#fff', fontWeight: 600 }}>New auto-reply</Box>}>
      <Box sx={{ width: 420, borderRight: `1px solid ${C.line}`, bgcolor: '#fff', p: 2, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', gap: 1 }}>
        {RULES.map((r, i) => (
          <Box key={r.name} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: '12px', bgcolor: i === open ? C.indigoSoft : 'transparent', border: `1px solid ${i === open ? '#C7D2FE' : 'transparent'}` }}>
            <ChannelDot ch={r.ch} size={28} />
            <Box sx={{ flex: 1, minWidth: 0 }}><b>{r.name}</b><Box sx={{ color: C.muted, fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.when}</Box></Box>
            <Box sx={{ flex: 'none', width: 36, height: 20, borderRadius: 10, bgcolor: r.on ? C.ok : '#D4D7E2', position: 'relative' }}><Box sx={{ position: 'absolute', top: 2, left: r.on ? 18 : 2, width: 16, height: 16, borderRadius: '50%', bgcolor: '#fff' }} /></Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box><b style={{ fontSize: 18 }}>{RULES[open].name}</b><Box sx={{ color: C.muted, fontSize: 13 }}>{o.sub}</Box></Box>
          <Badge tone="ok">● Live</Badge>
        </Box>
        {o.steps.map((x, i) => <Box key={x[1]}>{i ? link : null}{step(x, i < lit)}</Box>)}
        <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', gap: 1, p: 1.5, borderRadius: '12px', bgcolor: C.okSoft, color: '#166534', fontSize: 13.5 }}><ShieldCheck size={17} /> Stops by itself if another bot keeps answering back</Box>
      </Box>
    </Console>
  )
}

/** Training the AI assistant: uploaded documents and the persona it answers in. */
export function DocsMock() {
  const docs = [['Fees and timings.pdf', '2 pages'], ['Treatments FAQ.docx', '6 pages'], ['Clinic policies.pdf', '3 pages'], ['Insurance partners.txt', '1 page']]
  return (
    <Console active="ai" title="AI assistant" actions={<Badge tone="ok">● Answering on your website</Badge>}>
      <Box sx={{ flex: 1, p: 3, display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 3 }}>
        <Box sx={{ bgcolor: '#fff', borderRadius: '16px', border: `1px solid ${C.line}`, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}><b>Knowledge</b><Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: C.indigo, fontWeight: 600 }}><Upload size={15} /> Upload</Box></Box>
          {docs.map(([n, p]) => (
            <Box key={n} className="dc-row" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5, borderTop: `1px solid ${C.line}` }}>
              <Box sx={{ width: 36, height: 36, borderRadius: '10px', bgcolor: C.indigoSoft, color: C.indigo, display: 'grid', placeItems: 'center' }}><FileText size={17} /></Box>
              <Box sx={{ flex: 1 }}><b>{n}</b><Box sx={{ color: C.muted, fontSize: 13 }}>{p}</Box></Box>
              <Badge tone="ok"><Check size={12} /> Learned</Badge>
            </Box>
          ))}
        </Box>
        <Box sx={{ bgcolor: '#fff', borderRadius: '16px', border: `1px solid ${C.line}`, p: 3, display: 'grid', gap: 2, alignContent: 'start' }}>
          <b>Persona</b>
          <Box sx={{ p: 1.75, borderRadius: '12px', bgcolor: '#F7F8FC', lineHeight: 1.55, fontSize: 14 }}>You are the front desk of Sunrise Dental Clinic. Be warm and brief. Quote fees only from the documents. Offer a callback when someone wants to book.</Box>
          <b>Tone</b>
          <Box sx={{ display: 'flex', gap: 1 }}>{['Friendly', 'Formal', 'Brief'].map((t, i) => <Badge key={t} tone={i === 0 ? 'dark' : 'grey'}>{t}</Badge>)}</Box>
          <b>When it can't answer</b>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 14 }}><Bot size={16} color={C.indigo} /> Hands the chat to your team in the inbox</Box>
        </Box>
      </Box>
    </Console>
  )
}

export { Users }
