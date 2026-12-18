import Link from 'next/link';
import { Logo } from '@/components/ui';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/"><Logo h={38} /></Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">{children}</div>
        <p className="text-[12px] text-ink-500">© 2026 LedgerOS</p>
      </div>
      <div className="paint-purple hidden lg:block"><div className="relative z-10 flex h-full items-end p-12"><div className="rounded-3xl bg-white/95 p-8"><div className="display text-4xl leading-tight">ACCOUNT FOR<br />WHAT’S NEXT</div><p className="mt-3 text-ink-700">A ledger that stays balanced, a close that stays on track.</p></div></div></div>
    </div>
  );
}
