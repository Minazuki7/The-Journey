import Link from "next/link";
import { Nav } from "@/components/layout/Nav";

export default function FantasyHub() {
  return (
    <main className="relative">
      <Nav />
      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <h1 className="text-4xl sm:text-6xl font-decorative glow">
          The Fantasy Nexus
        </h1>
        <p className="mt-3 max-w-2xl opacity-90">
          A central hub connecting realms. Traverse to origin, forge, codex, or
          the bridge.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RealmCard
            title="The Origin Realm"
            href="/fantasy/realms/origin"
            subtitle="About"
          />
          <RealmCard
            title="The Forge of Creations"
            href="/fantasy/realms/forge"
            subtitle="Projects"
          />
          <RealmCard
            title="The Codex of Knowledge"
            href="/fantasy/realms/codex"
            subtitle="Skills"
          />
          <RealmCard
            title="The Bridge of Connection"
            href="/fantasy/realms/bridge"
            subtitle="Contact"
          />
        </div>
      </section>
    </main>
  );
}

function RealmCard({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group relative rounded-xl border border-white/10 bg-white/5 p-5 overflow-hidden hover:bg-white/10 transition"
    >
      <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(255,223,107,0.1),transparent_60%)] opacity-0 group-hover:opacity-100 transition" />
      <div className="relative">
        <div className="text-xs uppercase tracking-wide opacity-80">
          {subtitle}
        </div>
        <div className="mt-1 font-decorative text-xl">{title}</div>
      </div>
    </Link>
  );
}
