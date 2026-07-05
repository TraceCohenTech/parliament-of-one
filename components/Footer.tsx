export default function Footer() {
  return (
    <footer className="border-t border-paper/15 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-mono text-paper/70">
        <p>&copy; {new Date().getFullYear()} Parliament of One. Open source.</p>
        <div className="flex items-center gap-6">
          <a
            href="https://x.com/Trace_Cohen"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-wire transition-colors"
          >
            Twitter
          </a>
          <a href="mailto:t@nyvp.com" className="hover:text-wire transition-colors">
            Email
          </a>
          <a
            href="https://github.com/TraceCohenTech/parliament-of-one"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-wire transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
