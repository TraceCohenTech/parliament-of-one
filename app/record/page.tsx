import type { Metadata } from 'next';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'The Record Has Moved — Parliament of One',
};

// The single-session /record page has been replaced by per-session pages at /s/<slug>.
export default function RecordMovedPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <section className="max-w-3xl mx-auto px-6 pt-24 pb-24 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50 mb-4">
            Point of Order
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-6">The record has moved.</h1>
          <p className="text-paper/70 mb-10">
            Parliamentary records now live on per-session pages. The Florida session — the original
            record this page used to hold — is preserved in full at its new address.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/s/florida"
              className="font-mono text-xs uppercase tracking-widest border border-wire text-wire px-5 py-3 rounded-sm hover:bg-wire hover:text-ink transition-colors"
            >
              The Florida Session
            </Link>
            <Link
              href="/#sessions"
              className="font-mono text-xs uppercase tracking-widest border border-paper/25 text-paper/70 px-5 py-3 rounded-sm hover:text-paper hover:border-paper/50 transition-colors"
            >
              All Sessions
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
