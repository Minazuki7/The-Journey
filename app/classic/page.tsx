import Link from "next/link";
import { ClassicLayout } from "@/components/layout/ClassicLayout";
import { readContentJson } from "@/utils/setter";
import { ArrowRight, Code, Mail, User } from "lucide-react";

type Bio = {
  name: string;
  title?: string;
  intro?: string;
  photo?: string;
};

export default async function ClassicHome() {
  const bio = await readContentJson<Bio>("bio.json");

  return (
    <ClassicLayout>
      <section className="mx-auto max-w-5xl px-4 py-20">
        {/* Hero Section */}
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
            {bio.name || "Welcome"}
          </h1>
          {bio.title && (
            <p className="text-2xl text-muted font-medium">{bio.title}</p>
          )}
          {bio.intro && (
            <p className="text-lg opacity-90 max-w-3xl leading-relaxed">
              {bio.intro}
            </p>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/classic/about"
            className="group relative overflow-hidden rounded-xl border border-foreground/10 p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <User className="w-8 h-8 text-accent mb-3" />
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-sm opacity-70 mb-3">
              Learn more about my background
            </p>
            <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <Link
            href="/classic/projects"
            className="group relative overflow-hidden rounded-xl border border-foreground/10 p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Code className="w-8 h-8 text-accent mb-3" />
            <h3 className="text-lg font-semibold mb-2">Projects</h3>
            <p className="text-sm opacity-70 mb-3">
              Explore my work and creations
            </p>
            <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <Link
            href="/classic/skills"
            className="group relative overflow-hidden rounded-xl border border-foreground/10 p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Code className="w-8 h-8 text-accent mb-3" />
            <h3 className="text-lg font-semibold mb-2">Skills</h3>
            <p className="text-sm opacity-70 mb-3">Technologies I work with</p>
            <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          <Link
            href="/classic/contact"
            className="group relative overflow-hidden rounded-xl border border-foreground/10 p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Mail className="w-8 h-8 text-accent mb-3" />
            <h3 className="text-lg font-semibold mb-2">Contact</h3>
            <p className="text-sm opacity-70 mb-3">Get in touch with me</p>
            <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>
      </section>
    </ClassicLayout>
  );
}
