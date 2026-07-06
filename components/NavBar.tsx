import Link from 'next/link';

export default function NavBar() {
  return (
    <header className="border-b border-paper/15">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
        <Link href="/" className="text-paper hover:text-wire transition-colors">
          Parliament of One
        </Link>
        <nav className="flex items-center gap-6 text-paper/70">
          <Link href="/#sessions" className="hover:text-wire transition-colors">
            Sessions
          </Link>
          <Link href="/ask" className="hover:text-wire transition-colors">
            Ask
          </Link>
          <Link href="/about" className="hover:text-wire transition-colors">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
