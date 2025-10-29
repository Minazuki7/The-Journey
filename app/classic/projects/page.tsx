import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Project = {
  id: string;
  title: string;
  desc: string;
  stack?: string[];
  mode?: string;
};

export default async function ClassicProjects() {
  const projects = await readContentJson<Project[]>("projects.json");
  const classic = projects.filter(
    (p) => p.mode === "classic" || p.mode === "both"
  );
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {classic.map((p) => (
            <div
              key={p.id}
              className="rounded-md border border-foreground/10 p-4"
            >
              <div className="text-lg font-medium">{p.title}</div>
              <p className="mt-1 text-sm opacity-90">{p.desc}</p>
              {p.stack?.length ? (
                <div className="mt-2 flex flex-wrap gap-1">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded bg-foreground/10 px-2 py-0.5 text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
