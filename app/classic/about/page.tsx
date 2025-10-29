import { ClassicLayout } from "@/components/layout/ClassicLayout";
import { readContentJson } from "@/utils/setter";
import { Briefcase, GraduationCap, Heart } from "lucide-react";

type Bio = {
  name: string;
  title?: string;
  intro?: string;
  photo?: string;
};

export default async function ClassicAbout() {
  const bio = await readContentJson<Bio>("bio.json");

  return (
    <ClassicLayout>
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent mb-8">
          About Me
        </h1>

        {bio ? (
          <div className="space-y-12">
            {/* Profile Section */}
            <div className="flex flex-col sm:flex-row items-start gap-8">
              {bio.photo && (
                <div className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bio.photo}
                    alt={bio.name}
                    className="h-32 w-32 rounded-2xl object-cover ring-4 ring-accent/20"
                  />
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-2">{bio.name}</h2>
                {bio.title && (
                  <p className="text-lg text-accent mb-4">{bio.title}</p>
                )}
                <p className="text-base opacity-90 leading-relaxed whitespace-pre-wrap">
                  {bio.intro}
                </p>
              </div>
            </div>

            {/* Experience Highlights */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-foreground/10 p-6 hover:border-accent/30 transition-colors">
                <Briefcase className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3">Experience</h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  4+ years of experience in full-stack development, leading
                  teams as Tech Lead/CTO, and delivering scalable solutions
                  across web, desktop, and cloud platforms.
                </p>
              </div>

              <div className="rounded-xl border border-foreground/10 p-6 hover:border-accent/30 transition-colors">
                <GraduationCap className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3">Expertise</h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  Specialized in React, Next.js, Node.js, NestJS, GraphQL, and
                  modern DevOps practices. Passionate about clean code, scalable
                  architectures, and mentoring developers.
                </p>
              </div>

              <div className="rounded-xl border border-foreground/10 p-6 hover:border-accent/30 transition-colors sm:col-span-2">
                <Heart className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3">Passions</h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  Beyond coding, I'm passionate about teaching and knowledge
                  sharing, building tools that make developers' lives easier,
                  and exploring emerging technologies. I believe in creating
                  impactful projects that solve real-world problems.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-6 opacity-80">Loading...</p>
        )}
      </section>
    </ClassicLayout>
  );
}
