import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Project = { stack?: string[] };

export default async function ClassicSkills() {
  const projects = await readContentJson<Project[]>("projects.json");
  const set = new Set<string>();
  projects.forEach((p) => p.stack?.forEach((s) => set.add(s)));
  const skills = Array.from(set).sort((a, b) => a.localeCompare(b));

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-3xl font-semibold">Skills</h1>
        <p className="mt-2 opacity-80">Technologies I work with.</p>
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s} className="rounded-md border border-foreground/10 p-4">
              <div className="font-medium">{s}</div>
              <div className="text-xs opacity-70">
                Experience and usage across projects
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

