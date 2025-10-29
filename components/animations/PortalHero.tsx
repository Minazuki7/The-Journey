import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function PortalHero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-24 text-center">
      <div className="absolute inset-0 -z-10">
        <div className="starfield" />
      </div>
      <h1
        className={`text-4xl sm:text-6xl font-bold font-decorative drop-shadow glow`}
      >
        The Nexus
      </h1>
      <p className="mt-4 text-base sm:text-lg opacity-80 max-w-2xl mx-auto">
        Choose your path: a clean professional portfolio, or a magical,
        cinematic realm.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link href="/fantasy">
          <Button variant="accent" className="min-w-56">
            🧭 Continue the Journey
          </Button>
        </Link>
        <Link href="/classic">
          <Button className="min-w-56">📄 Return to the Ordinary</Button>
        </Link>
      </div>
      <div
        className={`mx-auto mt-16 h-40 w-40 rounded-full glow animate-portalPulse`}
      />
    </section>
  );
}
