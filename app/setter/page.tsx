import { Nav } from "@/components/layout/Nav";
import {
  getBio,
  getProjects,
  getSettings,
  updateContent,
} from "@/services/content";

type FileKey = "bio.json" | "projects.json" | "settings.json";

export default async function Setter() {
  const initialFile: FileKey = "bio.json";
  const data = await getBio();
  const raw = JSON.stringify(data, null, 2);

  async function saveAction(formData: FormData) {
    "use server";
    const file = formData.get("file") as string;
    const token = formData.get("token") as string;
    const content = formData.get("content") as string;
    await updateContent(file, JSON.parse(content), token);
  }

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Setter CMS</h1>
        <form action={saveAction} className="mt-4 grid gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              name="file"
              defaultValue={initialFile}
              className="rounded-md border border-foreground/20 bg-transparent px-3 py-2"
            >
              <option value="bio.json">bio.json</option>
              <option value="projects.json">projects.json</option>
              <option value="settings.json">settings.json</option>
            </select>
            <input
              name="token"
              type="password"
              placeholder="Token"
              className="rounded-md border border-foreground/20 bg-transparent px-3 py-2"
            />
            <button
              className="rounded-md bg-[hsl(var(--accent))] text-white px-4 py-2 hover:brightness-110"
              type="submit"
            >
              Save
            </button>
          </div>
          <textarea
            name="content"
            defaultValue={raw}
            className="min-h-[480px] w-full rounded-md border border-foreground/20 bg-transparent p-3 font-mono text-sm"
          />
        </form>
      </section>
    </main>
  );
}
