'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from './ui';
import { navProduct } from '@/content/site';
import { solutions } from '@/content/solutions';
import { compares } from '@/content/compare';

type Col = { heading?: string; links: { href: string; label: string; sub?: string }[] };
const menus: Record<string, Col[]> = {
  Product: [
    ...navProduct.map((g) => ({ heading: g.heading, links: g.items.map(([s, n, d]) => ({ href: `/product/${s}`, label: n, sub: d })) })),
    { heading: 'More', links: [{ href: '/integrations', label: 'Integrations', sub: 'Connectors and roadmap' }, { href: '/cpa-led-implementations', label: 'Implementation', sub: 'Guided migration & onboarding' }, { href: '/pricing', label: 'Pricing', sub: 'Three simple plans' }] },
  ],
  Solutions: [
    { heading: 'By role', links: solutions.filter((s) => s.kind === 'role').map((s) => ({ href: `/solutions/${s.slug}`, label: s.name })) },
    { heading: 'By industry', links: solutions.filter((s) => s.kind === 'industry').map((s) => ({ href: `/solutions/${s.slug}`, label: s.name })) },
    { heading: 'Compare', links: compares.map((c) => ({ href: `/compare/${c.slug}`, label: `LedgerOS vs. ${c.name}` })) },
  ],
  Community: [{ links: [{ href: '/community', label: 'Community hub', sub: 'Peers, events and sessions' }, { href: '/community#close-club', label: 'Close Club', sub: 'Monthly finance-ops meetup' }, { href: '/customers', label: 'Customers', sub: 'Illustrative scenarios' }] }],
  Partnerships: [{ links: [{ href: '/become-a-partner', label: 'Become a partner' }, { href: '/partner-library', label: 'Partner library' }, { href: '/become-a-partner#accounting', label: 'Accounting & advisory' }, { href: '/become-a-partner#technology', label: 'Technology partners' }] }],
  Resources: [
    { heading: 'Learn', links: [{ href: '/blog', label: 'Blog' }, { href: '/news', label: 'News' }, { href: '/resources', label: 'Resources hub' }, { href: '/resource/webinars', label: 'Webinars' }, { href: '/help-center', label: 'Help center' }] },
    { heading: 'Connect', links: [{ href: '/public-demo', label: 'Public demo' }, { href: '/talk-to-sales', label: 'Demo request' }, { href: '/contact-us', label: 'Contact us' }] },
    { heading: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/about/careers', label: 'Careers' }, { href: '/about/customer-success', label: 'Customer success' }] },
  ],
};

export default function Nav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mOpen, setMOpen] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 px-2 pt-2" onMouseLeave={() => setOpen(null)}>
      <Link href="/talk-to-sales" className="mb-2 flex h-9 items-center justify-center rounded-full bg-purple-300 text-[13px] font-medium hover:bg-purple-300/80">
        Join the LedgerOS Aura AI early-access list &rarr;
      </Link>
      <div className="flex items-stretch gap-2">
        <Link href="/" className="flex items-center rounded-2xl border border-line bg-white px-5 py-3" onClick={() => setMobile(false)}><Logo h={30} /></Link>
        <nav className="relative hidden flex-1 items-center rounded-2xl border border-line bg-white px-3 lg:flex">
          {Object.keys(menus).map((k) => (
            <button key={k} onMouseEnter={() => setOpen(k)} onFocus={() => setOpen(k)} className="flex items-center gap-1 rounded-lg px-4 py-2 text-[15px] hover:bg-beige-50">{k}<ChevronDown size={14} /></button>
          ))}
          <Link href="/customers" onMouseEnter={() => setOpen(null)} className="rounded-lg px-4 py-2 text-[15px] hover:bg-beige-50">Customers</Link>
          <Link href="/pricing" onMouseEnter={() => setOpen(null)} className="rounded-lg px-4 py-2 text-[15px] hover:bg-beige-50">Pricing</Link>
          <div className="ml-auto"><Link href="/login" className="rounded-lg px-4 py-2 text-[15px] hover:bg-beige-50">Log in</Link></div>
          {open && (
            <div className="absolute left-0 right-0 top-full z-50 pt-2">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-xl">
                <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${menus[open].length}, minmax(0,1fr))` }}>
                  {menus[open].map((c, i) => (
                    <div key={i}>
                      {c.heading && <div className="eyebrow mb-3 uppercase">{c.heading}</div>}
                      <ul className="space-y-1">
                        {c.links.map((l) => (
                          <li key={l.href}><Link href={l.href} onClick={() => setOpen(null)} className="block rounded-lg px-2 py-1.5 hover:bg-beige-50"><div className="text-[14px] font-medium">{l.label}</div>{l.sub && <div className="text-[12px] text-ink-500">{l.sub}</div>}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2 rounded-2xl border border-line bg-white p-2 lg:ml-0">
          <Link href="/talk-to-sales" className="btn-purple hidden !px-4 !py-2.5 sm:inline-flex">Request a demo</Link>
          <button aria-label="Menu" className="grid h-10 w-10 place-items-center lg:hidden" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobile && (
        <div className="mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-line bg-white p-4 lg:hidden">
          {Object.keys(menus).map((k) => (
            <div key={k} className="border-b border-line">
              <button className="flex w-full items-center justify-between py-3.5 text-left text-[16px]" onClick={() => setMOpen(mOpen === k ? null : k)}>{k}<ChevronDown size={16} className={mOpen === k ? 'rotate-180' : ''} /></button>
              {mOpen === k && <div className="pb-3 pl-2">{menus[k].flatMap((c) => c.links).map((l) => <Link key={l.href} href={l.href} onClick={() => setMobile(false)} className="block py-2 text-[14px] text-ink-700">{l.label}</Link>)}</div>}
            </div>
          ))}
          {[['/customers', 'Customers'], ['/pricing', 'Pricing'], ['/login', 'Log in']].map(([h, l]) => <Link key={h} href={h} onClick={() => setMobile(false)} className="block border-b border-line py-3.5 text-[16px]">{l}</Link>)}
          <Link href="/talk-to-sales" onClick={() => setMobile(false)} className="btn-purple mt-4 w-full">Request a demo</Link>
        </div>
      )}
    </header>
  );
}
