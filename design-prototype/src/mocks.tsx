import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { Bot, Check, CheckCheck, Download, FileText, Inbox, LayoutTemplate, Megaphone, Paperclip, Search, Send, Smile, Sparkles, Users, Globe, UserRound, Contact, Settings, Zap, Heart, MessageCircle, Upload, ShieldCheck } from 'lucide-react'
import { C, FONT, GRAD } from './tokens'
import { Badge, CHANNEL, ChannelDot, type Channel } from './ui'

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
          <Box component="img" src="./logo-mark.svg" alt="" sx={{ width: 26, height: 26 }} />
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

const Bubble = ({ me, children, time, tick }: { me?: boolean; children: ReactNode; time: string; tick?: boolean }) => (
  <Box sx={{ alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '72%', bgcolor: me ? C.waBubble : '#fff', borderRadius: me ? '14px 14px 4px 14px' : '14px 14px 14px 4px', px: 1.75, py: 1.1, boxShadow: '0 1px 1px rgba(0,0,0,.06)', fontSize: 14.5, lineHeight: 1.45 }}>
    {children}
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 0.5, mt: 0.4, fontSize: 11, color: '#667' }}>{time}{tick && <CheckCheck size={14} color="#34B7F1" />}</Box>
  </Box>
)

/** One inbox: thread list across channels, the open WhatsApp thread, and the contact panel. */
export function InboxMock() {
  return (
    <Console active="inbox" title="Inbox" actions={<><Badge tone="ok">● 3 teammates online</Badge></>}>
      <Box sx={{ width: 330, borderRight: `1px solid ${C.line}`, bgcolor: '#fff', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1, px: 1.5, height: 38, borderRadius: '10px', bgcolor: '#F2F3F8', color: C.muted }}><Search size={15} /> Search conversations</Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 0.75, px: 2, pb: 1.5 }}>{['All', 'Unassigned', 'Mine'].map((t, i) => <Badge key={t} tone={i === 0 ? 'dark' : 'grey'}>{t}</Badge>)}</Box>
        {THREADS.map((t, i) => (
          <Box key={t.who} className="ib-thread" sx={{ display: 'flex', gap: 1.5, px: 2, py: 1.5, alignItems: 'center', bgcolor: i === 0 ? C.indigoSoft : 'transparent', borderLeft: `3px solid ${i === 0 ? C.indigo : 'transparent'}` }}>
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: ['#FDE68A', '#FBCFE8', '#C7D2FE', '#BAE6FD', '#BBF7D0', '#FED7AA'][i], display: 'grid', placeItems: 'center', fontWeight: 700 }}>{t.who.replace('@', '').charAt(0).toUpperCase()}</Box>
              <Box sx={{ position: 'absolute', right: -3, bottom: -3, border: '2px solid #fff', borderRadius: '50%', display: 'flex' }}><ChannelDot ch={t.ch} size={18} /></Box>
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><b>{t.who}</b><span style={{ color: C.muted, fontSize: 12 }}>{t.time}</span></Box>
              <Box sx={{ color: C.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: 13.5 }}>{t.last}</Box>
            </Box>
            {t.unread ? <Box sx={{ minWidth: 20, height: 20, borderRadius: 10, bgcolor: C.indigo, color: '#fff', fontSize: 11, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{t.unread}</Box> : null}
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', bgcolor: '#EFEAE2', minWidth: 0 }}>
        <Box sx={{ height: 62, px: 2.5, bgcolor: '#fff', display: 'flex', alignItems: 'center', gap: 1.5, borderBottom: `1px solid ${C.line}` }}>
          <ChannelDot ch="whatsapp" size={30} />
          <Box sx={{ flex: 1 }}><b>Priya Nair</b><Box sx={{ fontSize: 12, color: C.muted }}>WhatsApp · +91 98•••• 3210</Box></Box>
          <Badge tone="indigo">Assigned to you</Badge>
        </Box>
        <Box sx={{ flex: 1, p: 3, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
          <Box sx={{ alignSelf: 'center', fontSize: 12, bgcolor: 'rgba(255,255,255,.8)', px: 1.5, py: 0.5, borderRadius: 2, color: C.muted }}>Today</Box>
          <Bubble time="10:41">Hi! Is the cold-pressed groundnut oil 1 L back in stock?</Bubble>
          <Bubble time="10:41">Also the 250 g jaggery pack 🙂</Bubble>
          <Bubble me time="10:43" tick>Hi Priya! Both are back since this morning. Shall I keep one of each for you?</Bubble>
          <Bubble time="10:44">Yes please, cash on delivery</Bubble>
        </Box>
        <Box sx={{ m: 2, mt: 0, bgcolor: '#fff', borderRadius: '14px', p: 1.25, display: 'flex', alignItems: 'center', gap: 1.25, boxShadow: '0 1px 2px rgba(0,0,0,.08)' }}>
          <Smile size={20} color={C.muted} /><Paperclip size={20} color={C.muted} />
          <Box sx={{ flex: 1, color: C.muted }}>Reply on WhatsApp…</Box>
          <Box sx={{ width: 38, height: 38, borderRadius: '50%', bgcolor: C.waDeep, display: 'grid', placeItems: 'center' }}><Send size={17} color="#fff" /></Box>
        </Box>
      </Box>
      <Box sx={{ width: 250, bgcolor: '#fff', borderLeft: `1px solid ${C.line}`, p: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Box sx={{ width: 64, height: 64, mx: 'auto', borderRadius: '50%', bgcolor: '#FDE68A', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 24 }}>P</Box>
          <Box sx={{ mt: 1, fontWeight: 700, fontSize: 16 }}>Priya Nair</Box>
          <Box sx={{ color: C.muted, fontSize: 13 }}>Pune</Box>
        </Box>
        <Box>
          <Box sx={{ fontSize: 12, fontWeight: 600, color: C.muted, mb: 1, textTransform: 'uppercase', letterSpacing: '.06em' }}>One contact, every channel</Box>
          {(['whatsapp', 'instagram', 'email'] as Channel[]).map((ch) => <Box key={ch} sx={{ display: 'flex', gap: 1, alignItems: 'center', py: 0.6 }}><ChannelDot ch={ch} size={20} />{CHANNEL[ch].label}</Box>)}
        </Box>
        <Box>
          <Box sx={{ fontSize: 12, fontWeight: 600, color: C.muted, mb: 1, textTransform: 'uppercase', letterSpacing: '.06em' }}>Lead</Box>
          <Badge tone="teal">From website form</Badge>
        </Box>
      </Box>
    </Console>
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

const LEADS: { name: string; src: string; ch: Channel; phone: string; when: string; status: 'New' | 'Contacted' | 'Won' }[] = [
  { name: 'Ananya Rao', src: 'Website form', ch: 'web', phone: '+91 98•••• 1204', when: '11:42 pm', status: 'New' },
  { name: 'Rohan Shah', src: 'Instagram DM', ch: 'instagram', phone: '+91 99•••• 7781', when: '9:15 pm', status: 'New' },
  { name: 'Meera Iyer', src: 'Website chat', ch: 'web', phone: '+91 97•••• 4410', when: 'Yesterday', status: 'Contacted' },
  { name: 'Vikram Patil', src: 'WhatsApp', ch: 'whatsapp', phone: '+91 98•••• 0032', when: 'Yesterday', status: 'Contacted' },
  { name: 'Fatima Sheikh', src: 'Email', ch: 'email', phone: '+91 90•••• 6625', when: 'Mon', status: 'Won' },
  { name: 'Karan Malhotra', src: 'Website form', ch: 'web', phone: '+91 88•••• 9017', when: 'Mon', status: 'Contacted' },
  { name: 'Divya Menon', src: 'Instagram DM', ch: 'instagram', phone: '+91 96•••• 3358', when: 'Sun', status: 'New' }
]

/** Leads from every source in one list, with CSV export. */
export function LeadsMock() {
  const tone = { New: 'indigo', Contacted: 'warn', Won: 'ok' } as const
  return (
    <Console active="leads" title="Leads" actions={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.9, border: `1px solid ${C.line}`, borderRadius: '10px', fontWeight: 600 }}><Download size={15} /> Export CSV</Box>}>
      <Box sx={{ flex: 1, p: 3 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>{['All sources', 'Website', 'Chat', 'Instagram', 'WhatsApp'].map((t, i) => <Badge key={t} tone={i === 0 ? 'dark' : 'grey'}>{t}</Badge>)}</Box>
        <Box sx={{ bgcolor: '#fff', borderRadius: '14px', border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 1.1fr .8fr .8fr', px: 2.5, py: 1.5, fontSize: 12, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '.05em', borderBottom: `1px solid ${C.line}` }}>
            <span>Name</span><span>Source</span><span>Phone</span><span>When</span><span>Status</span>
          </Box>
          {LEADS.map((l) => (
            <Box key={l.name} className="ld-row" sx={{ display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 1.1fr .8fr .8fr', alignItems: 'center', px: 2.5, py: 1.6, borderBottom: `1px solid ${C.line}`, fontSize: 14.5 }}>
              <b>{l.name}</b>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><ChannelDot ch={l.ch} size={20} />{l.src}</Box>
              <span style={{ fontFamily: FONT.mono, fontSize: 13 }}>{l.phone}</span>
              <span style={{ color: C.muted }}>{l.when}</span>
              <span><Badge tone={tone[l.status]}>{l.status}</Badge></span>
            </Box>
          ))}
        </Box>
      </Box>
    </Console>
  )
}

/** A WhatsApp template submitted from the console, with Meta's review status shown in place. */
export function TemplatesMock() {
  const steps = ['Submitted to Meta', 'In review', 'Approved']
  return (
    <Console active="templates" title="Templates" actions={<Box sx={{ px: 1.75, py: 0.9, borderRadius: '10px', bgcolor: C.indigo, color: '#fff', fontWeight: 600 }}>New template</Box>}>
      <Box sx={{ flex: 1, p: 3, display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 3 }}>
        <Box sx={{ bgcolor: '#fff', borderRadius: '16px', border: `1px solid ${C.line}`, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box><Box sx={{ fontFamily: FONT.mono, fontWeight: 600 }}>order_shipped</Box><Box sx={{ color: C.muted, fontSize: 13 }}>Utility · English</Box></Box>
            <Box className="tp-status"><Badge tone="ok"><Check size={13} /> APPROVED</Badge></Box>
          </Box>
          <Box sx={{ bgcolor: '#EFEAE2', borderRadius: '14px', p: 2.5 }}>
            <Box sx={{ bgcolor: '#fff', borderRadius: '12px 12px 12px 4px', p: 1.75, fontSize: 14.5, lineHeight: 1.5, maxWidth: 380 }}>
              Hi <Box component="span" sx={{ bgcolor: C.indigoSoft, color: C.indigo, px: 0.5, borderRadius: 1, fontFamily: FONT.mono, fontSize: 13 }}>{'{{1}}'}</Box>, your order <Box component="span" sx={{ bgcolor: C.indigoSoft, color: C.indigo, px: 0.5, borderRadius: 1, fontFamily: FONT.mono, fontSize: 13 }}>{'{{2}}'}</Box> has shipped and should reach you in 2 to 3 days. Reply here with any question.
            </Box>
          </Box>
          <Box sx={{ mt: 'auto', color: C.muted, fontSize: 13 }}>Variables are filled in per contact when you send.</Box>
        </Box>
        <Box sx={{ bgcolor: '#fff', borderRadius: '16px', border: `1px solid ${C.line}`, p: 3 }}>
          <b>Review status</b>
          <Box sx={{ mt: 2.5, display: 'grid', gap: 2.25 }}>
            {steps.map((s, i) => (
              <Box key={s} className="tp-step" sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: i === 2 ? C.ok : C.indigo, color: '#fff', display: 'grid', placeItems: 'center' }}><Check size={15} /></Box>
                <Box><b>{s}</b><Box sx={{ color: C.muted, fontSize: 13 }}>{['Today, 10:02', 'Today, 10:03', 'Today, 10:31'][i]}</Box></Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 3, p: 1.75, borderRadius: '12px', bgcolor: C.indigoSoft, color: '#3730A3', fontSize: 13.5 }}>No emails back and forth: the status updates here when Meta decides.</Box>
        </Box>
      </Box>
    </Console>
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

/** A phone showing one chat, for the use-case row. */
export function ChatPhone({ biz, ch, msgs }: { biz: string; ch: Channel; msgs: { me?: boolean; t: string }[] }) {
  const wa = ch === 'whatsapp'
  return (
    <Box sx={{ width: '100%', aspectRatio: '9 / 16', display: 'flex', flexDirection: 'column', bgcolor: wa ? '#EFEAE2' : '#fff', fontFamily: FONT.body, fontSize: 13 }}>
      <Box sx={{ pt: 4.5, pb: 1.25, px: 1.75, display: 'flex', alignItems: 'center', gap: 1, bgcolor: wa ? C.waDeep : '#fff', color: wa ? '#fff' : C.text, borderBottom: wa ? 0 : `1px solid ${C.line}` }}>
        <ChannelDot ch={ch} size={26} />
        <Box sx={{ minWidth: 0 }}><b style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{biz}</b><Box sx={{ fontSize: 11, opacity: 0.75 }}>{CHANNEL[ch].label}</Box></Box>
      </Box>
      <Box sx={{ flex: 1, p: 1.5, display: 'flex', flexDirection: 'column', gap: 1, justifyContent: 'flex-end' }}>
        {msgs.map((m, i) => (
          <Box key={i} sx={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '82%', px: 1.4, py: 0.9, lineHeight: 1.4, borderRadius: m.me ? '12px 12px 3px 12px' : '12px 12px 12px 3px', bgcolor: m.me ? (wa ? C.waBubble : C.indigo) : wa ? '#fff' : '#F1F2F8', color: m.me && !wa ? '#fff' : C.text }}>{m.t}</Box>
        ))}
      </Box>
    </Box>
  )
}

/** An Instagram post with a comment, the public auto-reply under it, and the private DM it sent. */
export function IgPostPhone({ handle = 'kavya.organics' }: { handle?: string }) {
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
        <Box className="ig-c1" sx={{ display: 'flex', gap: 1 }}>{av('#C7D2FE', 'R')}<Box><b>rohan.makes</b> Price for 1 L? 😍</Box></Box>
        <Box className="ig-c2" sx={{ display: 'flex', gap: 1, ml: 4 }}>{av('#FDE68A', 'K')}<Box><b>{handle}</b> Sent you the details in DM 💌</Box></Box>
      </Box>
      <Box className="ig-dm" sx={{ mt: 'auto', m: 1.25, p: 1.25, borderRadius: '14px', bgcolor: '#F3F4F8', display: 'grid', gap: 0.75 }}>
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

/** The auto-replies console: rule list, and one rule opened with its trigger and actions. */
export function RulesMock() {
  const step = (I: typeof Zap, t: string, s: string, tone: string) => (
    <Box className="rl-step" sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: 1.75, borderRadius: '12px', border: `1px solid ${C.line}`, bgcolor: '#fff' }}>
      <Box sx={{ width: 34, height: 34, borderRadius: '10px', bgcolor: tone, color: '#fff', display: 'grid', placeItems: 'center', flex: 'none' }}><I size={17} /></Box>
      <Box><b>{t}</b><Box sx={{ color: C.muted, fontSize: 13.5, mt: 0.25 }}>{s}</Box></Box>
    </Box>
  )
  const link = <Box sx={{ width: 2, height: 16, bgcolor: C.line, ml: 3.25 }} />
  return (
    <Console active="auto" title="Auto-replies" actions={<Box sx={{ px: 1.75, py: 0.9, borderRadius: '10px', bgcolor: C.indigo, color: '#fff', fontWeight: 600 }}>New auto-reply</Box>}>
      <Box sx={{ width: 420, borderRight: `1px solid ${C.line}`, bgcolor: '#fff', p: 2, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', gap: 1 }}>
        {RULES.map((r, i) => (
          <Box key={r.name} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: '12px', bgcolor: i === 0 ? C.indigoSoft : 'transparent', border: `1px solid ${i === 0 ? '#C7D2FE' : 'transparent'}` }}>
            <ChannelDot ch={r.ch} size={28} />
            <Box sx={{ flex: 1, minWidth: 0 }}><b>{r.name}</b><Box sx={{ color: C.muted, fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.when}</Box></Box>
            <Box sx={{ flex: 'none', width: 36, height: 20, borderRadius: 10, bgcolor: r.on ? C.ok : '#D4D7E2', position: 'relative' }}><Box sx={{ position: 'absolute', top: 2, left: r.on ? 18 : 2, width: 16, height: 16, borderRadius: '50%', bgcolor: '#fff' }} /></Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box><b style={{ fontSize: 18 }}>Price comments</b><Box sx={{ color: C.muted, fontSize: 13 }}>Instagram · on all posts</Box></Box>
          <Badge tone="ok">● Live</Badge>
        </Box>
        {step(MessageCircle, 'When someone comments', 'Comment contains "price", "cost" or "how much"', C.ig)}
        {link}
        {step(MessageCircle, 'Reply under the comment', '"Sent you the details in DM 💌"', C.indigo)}
        {link}
        {step(Send, 'Send a private DM', '"Hi {{first_name}}! The 1 L bottle is ₹449…"', C.indigo)}
        {link}
        {step(UserRound, 'Update the contact', 'Interested in: groundnut oil', C.teal)}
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
