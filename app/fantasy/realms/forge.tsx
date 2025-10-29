import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Project = {
  id: string;
  title: string;
  desc: string;
  stack?: string[];
  fantasy_desc?: string;
  mode?: string;
};

export default async function ForgeRealm() {
  const projects = await readContentJson<Project[]>("projects.json");
  return (
    <main className="relative">
      <Nav />
      <section className="relative mx-auto max-w-6xl px-4 py-16">
        <div className="absolute inset-0 -z-10">
          <div className="starfield" />
        </div>
        <h1 className="font-decorative text-4xl glow">
          The Forge of Creations
        </h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group relative rounded-xl border border-white/10 bg-white/5 p-5 overflow-hidden hover:bg-white/10 transition"
            >
              <div className="pointer-events-none absolute -inset-12 bg-[radial-gradient(circle_at_center,rgba(255,223,107,0.12),transparent_60%)] opacity-0 group-hover:opacity-100 transition" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wide opacity-80">
                  Project
                </div>
                <div className="mt-1 font-decorative text-xl">{p.title}</div>
                <p className="mt-2 text-sm opacity-90">
                  {p.fantasy_desc || p.desc}
                </p>
                {p.stack?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded bg-black/20 px-2 py-1 text-xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
