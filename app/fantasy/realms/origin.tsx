import { Nav } from "@/components/layout/Nav";
import { readContentJson } from "@/utils/setter";

type Bio = {
  name: string;
  fantasy_intro?: string;
  intro?: string;
  photo?: string;
};

function transformToLore(text: string) {
  return `The Origin Codex — ${text}`;
}

export default async function OriginRealm() {
  const bio = await readContentJson<Bio>("bio.json");
  return (
    <main className="relative">
      <Nav />
      <section className="relative mx-auto max-w-5xl px-4 py-16">
        <div className="absolute inset-0 -z-10 opacity-70">
          <div className="starfield" />
        </div>
        <h1 className="font-decorative text-4xl glow">The Origin Realm</h1>
        <div className="mt-4 opacity-90 whitespace-pre-wrap">
          {bio
            ? bio.fantasy_intro || transformToLore(bio.intro || "")
            : "Scribing the Codex..."}
        </div>
      </section>
    </main>
  );
}
