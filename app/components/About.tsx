import { getAbout } from "../lib/api";

export default async function About() {
  const about = await getAbout();

  return (
    <section
      id="over-mij"
      className="w-screen h-screen flex-shrink-0 [scroll-snap-align:start] flex items-center overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          <div>
            <p className="font-mono text-xs text-white/25 tracking-[0.3em] uppercase mb-6">
              01 — Over mij
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              Wie ben ik?
            </h2>
          </div>

          <div className="space-y-6 text-white/50 text-lg leading-relaxed pt-1 md:pt-14">
            {about ? (
              <>
                <p>{about.intro}</p>
                <p>{about.body}</p>
              </>
            ) : (
              <>
                <p>
                  Ik ben Wietze Halma, een full-stack developer gepassioneerd door
                  het bouwen van snelle, mooie en gebruiksvriendelijke webapplicaties.
                </p>
                <p className="text-white/25 text-base">
                  Content komt binnenkort.
                </p>
              </>
            )}

            <div className="flex items-center gap-5 pt-4">
              <a
                href="https://github.com/wietze5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/30 hover:text-white transition-colors duration-300 tracking-wide border-b border-white/10 hover:border-white pb-0.5"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/wietze-h-040332339/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/30 hover:text-white transition-colors duration-300 tracking-wide border-b border-white/10 hover:border-white pb-0.5"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
