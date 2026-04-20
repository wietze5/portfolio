import { getSkills } from "../lib/api";

export default async function Skills() {
  const skills = await getSkills();

  return (
    <section
      id="skills"
      className="w-screen h-screen flex-shrink-0 [scroll-snap-align:start] flex items-center overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 w-full">
        <div className="mb-12">
          <p className="font-mono text-xs text-white/25 tracking-[0.3em] uppercase mb-6">
            02 — Skills
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Wat ik gebruik
          </h2>
        </div>

        {skills.length === 0 ? (
          <p className="text-white/20 font-mono text-sm">Komt binnenkort.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-white/[0.06]">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-[#080808]/90 p-6 group hover:bg-white/[0.05] transition-colors duration-300"
              >
                <p className="text-white/80 font-medium mb-2 group-hover:text-white transition-colors duration-300">
                  {skill.name}
                </p>
                <p className="font-mono text-xs text-white/20 tracking-wider uppercase">
                  {skill.level}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
