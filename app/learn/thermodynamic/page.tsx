import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { TrackGlyph } from "@/components/TrackGlyph";
import { pageMetadata } from "@/components/tracks/page-meta";
import { getTrack } from "@/content/tracks";
import { thermodynamicModules } from "@/content/modules/thermodynamic";

const track = getTrack("thermodynamic-computing")!;

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Thermodynamic Computing Theory",
    description:
      "Learn the theory behind thermodynamic computing. Eight modules covering entropy, Landauer's principle, sampling, energy-based models, Boltzmann machines, and connections to AI efficiency.",
    canonical: "/learn/thermodynamic",
  }),
  robots: { index: false, follow: false },
};

export default function ThermodynamicLearnIndexPage() {
  const weekGroups = [1, 2, 3, 4] as const;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)]">
      <Container className="min-w-0 py-16 sm:py-20 lg:py-24">
        <Reveal>
          <div className="flex items-start gap-6">
            <TrackGlyph
              slug="thermodynamic-computing"
              size={80}
              className="hidden h-16 w-16 sm:block lg:h-20 lg:w-20"
            />
            <div className="min-w-0 flex-1">
              <SectionHeader
                as="h1"
                index={track.index}
                label="Theory"
                title="Thermodynamic Computing"
                lede="Read the theory for each module before tackling the exercises. Each page covers core concepts, worked examples, and links to practice problems."
              />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={`/tracks/${track.slug}`}>View track syllabus</LinkButton>
            <LinkButton href={`/problems/${track.slug}`}>Practice problems</LinkButton>
          </div>
        </Reveal>

        {weekGroups.map((week) => {
          const weekModules = thermodynamicModules.filter((m) => m.week === week);
          return (
            <Reveal key={week}>
              <section className="mt-12">
                <div className="flex items-center gap-3">
                  <span className="ak-label text-ink">Week {week}</span>
                  <span className="text-sm text-muted">{weekModules.length} modules</span>
                </div>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {weekModules.map((module) => (
                    <li key={module.slug}>
                      <Link
                        href={`/learn/thermodynamic/${module.slug}`}
                        className="ak-link-row flex items-start gap-4 py-5 px-2 sm:px-4"
                      >
                        <span className="ak-label mt-0.5 w-8 shrink-0 text-ink">
                          {String(module.index).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base text-ink">{module.title}</h3>
                          <ul className="mt-2 space-y-1">
                            {module.objectives.slice(0, 2).map((obj, i) => (
                              <li
                                key={i}
                                className="text-sm text-muted leading-relaxed"
                              >
                                {obj}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <span className="ak-label mt-0.5 shrink-0 text-muted">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          );
        })}

        <Reveal>
          <section className="mt-16 border border-line p-6 sm:p-8">
            <h2 className="ak-serif text-xl leading-tight text-ink">
              How to use this material
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted leading-relaxed">
              <li>
                <strong className="text-ink">Read first:</strong> Each module page covers the
                core theory you need before attempting problems.
              </li>
              <li>
                <strong className="text-ink">Work the example:</strong> Every page includes a
                fully worked example. Follow the steps before moving on.
              </li>
              <li>
                <strong className="text-ink">Check yourself:</strong> Answer the
                self-check questions in your own words to verify understanding.
              </li>
              <li>
                <strong className="text-ink">Practice:</strong> Each page links to related
                problems from the problem catalog.
              </li>
            </ul>
          </section>
        </Reveal>

        <nav className="mt-8" aria-label="Track navigation">
          <Link href="/tracks/thermodynamic-computing" className="ak-label text-ink hover:underline">
            ← Back to Thermodynamic track
          </Link>
        </nav>
      </Container>
    </div>
  );
}
