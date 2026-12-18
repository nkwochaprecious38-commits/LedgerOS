import Link from 'next/link';
import { navProduct } from '@/content/site';
import { solutions } from '@/content/solutions';
import { compares } from '@/content/compare';
import { CtaBlock, Logo } from './ui';
const Linkedin = ({ size = 16 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3zM9.75 9.75h3.8v1.54h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4z" /></svg>;
const Twitter = ({ size = 16 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.1 8.12L22.75 22h-6.54l-5.12-6.7L5.2 22H1.94l7.6-8.68L1.5 2h6.7l4.63 6.12zM17.1 20.05h1.8L7.2 3.84H5.27z" /></svg>;

const L = ({ href, children }: { href: string; children: React.ReactNode }) => <li><Link href={href} className="text-[14px] text-ink-700 hover:text-purple-500">{children}</Link></li>;
const H = ({ children }: { children: React.ReactNode }) => <div className="eyebrow mb-4 mt-0 uppercase">{children}</div>;
const B = ({ children }: { children: React.ReactNode }) => <div className="mb-3 text-[14px] font-semibold">{children}</div>;

export default function Footer() {
  return (
    <footer>
      <div className="wrap overflow-hidden pt-20" aria-hidden>
        <div className="display select-none text-center text-[clamp(9rem,44vw,40rem)] leading-[.74] tracking-[-0.04em] text-green-500" style={{ transform: 'rotate(180deg)', fontStretch: '125%' }}>OS</div>
      </div>
      <CtaBlock title="ACCOUNT FOR WHAT’S NEXT" sub="Zero-day close starts with a better ledger." />
      <div className="wrap border-t border-line py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          <div>
            <H>Product</H>
            {navProduct.map((g) => (<div key={g.heading} className="mb-6"><B>{g.heading}</B><ul className="space-y-2.5">{g.items.map(([s, n]) => <L key={s} href={`/product/${s}`}>{n}</L>)}</ul></div>))}
            <B>More</B><ul className="space-y-2.5"><L href="/integrations">Integrations</L><L href="/cpa-led-implementations">Implementation</L><L href="/pricing">Pricing</L></ul>
          </div>
          <div>
            <H>Solutions</H><B>By role</B>
            <ul className="space-y-2.5">{solutions.filter((s) => s.kind === 'role').map((s) => <L key={s.slug} href={`/solutions/${s.slug}`}>{s.name}</L>)}</ul>
            <div className="mt-6"><B>Vendor comparisons</B></div>
            <ul className="space-y-2.5">{compares.map((c) => <L key={c.slug} href={`/compare/${c.slug}`}>{c.name}</L>)}</ul>
          </div>
          <div>
            <H>Industries</H>
            <ul className="space-y-2.5">{solutions.filter((s) => s.kind === 'industry').map((s) => <L key={s.slug} href={`/solutions/${s.slug}`}>{s.name}</L>)}</ul>
          </div>
          <div>
            <H>Community</H><ul className="space-y-2.5"><L href="/community">Community hub</L><L href="/community#close-club">Close Club</L><L href="/customers">Customers</L></ul>
            <div className="mt-8"><H>Partnerships</H></div>
            <ul className="space-y-2.5"><L href="/partner-library">Partner library</L><L href="/become-a-partner">Become a partner</L></ul>
          </div>
          <div>
            <H>Resources</H>
            <ul className="space-y-2.5"><L href="/blog">Blog</L><L href="/news">News</L><L href="/resources">Resources hub</L><L href="/resource/webinars">Webinars</L><L href="/help-center">Help center</L><L href="/public-demo">Public demo</L></ul>
          </div>
          <div>
            <H>Company</H>
            <ul className="space-y-2.5"><L href="/about">About</L><L href="/about/careers">Careers</L><L href="/about/customer-success">Customer success</L><L href="/contact-us">Contact us</L></ul>
            <div className="mt-5 flex gap-2"><a aria-label="LinkedIn" href="#" className="grid h-9 w-9 place-items-center rounded-lg border border-line"><Linkedin size={16} /></a><a aria-label="X" href="#" className="grid h-9 w-9 place-items-center rounded-lg border border-line"><Twitter size={16} /></a></div>
            <div className="mt-8"><H>Legal</H></div>
            <ul className="space-y-2.5"><L href="/msa">MSA</L><L href="/sub-processors">Sub-processor list</L><L href="/security">Security</L><L href="/dpa-annex">DPA</L></ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Logo h={84} />
          <div className="text-[13px]">
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-medium"><Link href="/terms-and-conditions">Terms of use</Link><Link href="/privacy-policy">Privacy Notice</Link><Link href="/cookie-policy">Cookie Policy</Link></div>
            <p className="mt-3 text-ink-500">© 2026 LedgerOS. “LedgerOS” and the LedgerOS logo are marks of the company.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
