import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Settings = { contactEmail?: string };

export default async function BridgeRealm() {
  const s = await readContentJson<Settings>("settings.json");
  const email = s.contactEmail || "";
  return (
    <main className="relative">
      <Nav />
      <section className="relative mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="starfield" />
        </div>
        <h1 className="font-decorative text-4xl glow">
          The Bridge of Connection
        </h1>
        <p className="mt-3 opacity-90">
          Cross the celestial bridge to reach me.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 grid gap-3 text-left"
        >
          <input
            type="text"
            placeholder="Your name"
            className="rounded-md border border-white/20 bg-white/10 px-3 py-2 backdrop-blur"
          />
          <input
            type="email"
            placeholder="Your email"
            className="rounded-md border border-white/20 bg-white/10 px-3 py-2 backdrop-blur"
          />
          <textarea
            placeholder="Your message"
            className="min-h-[120px] rounded-md border border-white/20 bg-white/10 px-3 py-2 backdrop-blur"
          />
          <button
            className="rounded-md bg-[hsl(var(--accent))] text-white px-4 py-2 hover:brightness-110"
            type="submit"
          >
            Send (opens email client)
          </button>
          {email && (
            <a
              href={`mailto:${email}`}
              className="text-sm opacity-80 underline underline-offset-4"
            >
              Or email me at {email}
            </a>
          )}
        </form>
      </section>
    </main>
  );
}
