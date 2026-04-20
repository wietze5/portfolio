import { getProjects } from "../lib/api";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <section
      id="projecten"
      className="w-screen h-screen flex-shrink-0 [scroll-snap-align:start] flex items-center overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 w-full">
        <div className="mb-12">
          <p className="font-mono text-xs text-white/25 tracking-[0.3em] uppercase mb-6">
            03 — Projecten
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Wat ik gebouwd heb
          </h2>
        </div>

        {projects.length === 0 ? (
          <p className="text-white/20 font-mono text-sm">Komt binnenkort.</p>
        ) : (
          <div className="space-y-px bg-white/[0.06]">
            {projects.map((project, i) => (
              <a
                key={project.id}
                href={project.url ?? project.github_url ?? "#"}
                target={project.url ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 bg-[#080808]/90 p-8 md:p-10 hover:bg-white/[0.05] transition-colors duration-300"
              >
                <span className="font-mono text-xs text-white/15 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex-1">
                  <h3 className="text-lg font-medium text-white/80 group-hover:text-white transition-colors duration-300 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/35 leading-relaxed max-w-lg">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:justify-end shrink-0">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-white/25 border border-white/[0.08] px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="text-white/20 group-hover:text-white/60 transition-colors duration-300 text-lg shrink-0 hidden md:block">
                  →
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
