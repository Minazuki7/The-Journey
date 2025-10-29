import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Project = { stack?: string[] };

export default async function CodexRealm() {
  const list = await readContentJson<Project[]>("projects.json");
  const s = new Set<string>();
  list.forEach((p) => p.stack?.forEach((x) => s.add(x)));
  const items = Array.from(s).sort((a, b) => a.localeCompare(b));

  return (
    <main className="relative">
      <Nav />
      <section className="relative mx-auto max-w-6xl px-4 py-16">
        <div className="absolute inset-0 -z-10">
          <div className="starfield" />
        </div>
        <h1 className="font-decorative text-4xl glow">
          The Codex of Knowledge
        </h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((skill) => (
            <div
              key={skill}
              className="relative rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur overflow-hidden"
            >
              <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(0,188,212,0.12),transparent_60%)] opacity-0 hover:opacity-100 transition" />
              <div className="font-decorative text-xl">{skill}</div>
              <div className="mt-1 text-xs opacity-80">Rune of mastery</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
