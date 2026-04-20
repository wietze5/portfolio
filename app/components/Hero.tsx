"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-screen h-screen flex-shrink-0 [scroll-snap-align:start] flex items-center overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-white/30 tracking-[0.3em] uppercase mb-8">
            Full-stack Developer
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] mb-8">
            Wietze
            <br />
            <span className="text-white/20">Halma</span>
          </h1>

          <p className="text-white/40 text-lg md:text-xl max-w-md leading-relaxed mb-12">
            Ik bouw digitale producten met aandacht voor detail, performance en
            een scherp oog voor design.
          </p>

          <div className="flex items-center gap-6">
            <button
              onClick={() =>
                document.getElementById("projecten")?.scrollIntoView({
                  behavior: "smooth",
                  inline: "start",
                  block: "nearest",
                })
              }
              className="px-6 py-3 border border-white/20 text-sm text-white/80 hover:bg-white hover:text-black transition-all duration-300 tracking-wide"
            >
              Projecten bekijken
            </button>
            <button
              onClick={() =>
                document.getElementById("over-mij")?.scrollIntoView({
                  behavior: "smooth",
                  inline: "start",
                  block: "nearest",
                })
              }
              className="text-sm text-white/30 hover:text-white transition-colors duration-300 tracking-wide"
            >
              Over mij →
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 flex items-center gap-3 text-white/20">
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <div className="h-px w-16 bg-gradient-to-r from-white/20 to-transparent" />
      </div>
    </section>
  );
}
