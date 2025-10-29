import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Settings = { contactEmail?: string };

export default async function ClassicContact() {
  const s = await readContentJson<Settings>("settings.json");
  const email = s.contactEmail || "";
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="mt-3 opacity-80">Feel free to reach out.</p>
        {email && (
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-block underline underline-offset-4"
          >
            {email}
          </a>
        )}
      </section>
    </main>
  );
}
