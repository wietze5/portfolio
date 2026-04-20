export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.04]">
      <div className="px-6 md:px-12 h-10 flex items-center justify-between">
        <p className="font-mono text-xs text-white/15 tracking-widest uppercase">
          Wietze Halma — {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/wietze5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/15 hover:text-white/50 transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/wietze-h-040332339/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/15 hover:text-white/50 transition-colors duration-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
