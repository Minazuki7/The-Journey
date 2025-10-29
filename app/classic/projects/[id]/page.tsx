import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Project = { id: string; title: string; desc: string; stack?: string[] };

export default async function ClassicProjectDetail({
  params,
}: {
  params: { id: string };
}) {
  const projects = await readContentJson<Project[]>("projects.json");
  const project = projects.find((p) => p.id === params.id);

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-3xl px-4 py-16">
        {project ? (
          <>
            <h1 className="text-3xl font-semibold">{project.title}</h1>
            <p className="mt-3 opacity-90">{project.desc}</p>
            {project.stack?.length ? (
              <div className="mt-4 flex flex-wrap gap-1">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded bg-foreground/10 px-2 py-0.5 text-xs"
                  >
                    {s}
                  </span>
                ))}
              </div>
            ) : null}
          </>
        ) : (
          <h1 className="text-2xl">Project not found</h1>
        )}
      </section>
    </main>
  );
}

