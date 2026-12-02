import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/components/tracks/page-meta";
import { TheoryContent } from "@/components/learn/TheoryContent";
import {
  thermodynamicModules,
  getThermodynamicModule,
  getThermodynamicModuleProblems,
  getAllThermodynamicModuleSlugs,
} from "@/content/modules/thermodynamic";

type ModulePageProps = {
  params: Promise<{ module: string }>;
};

export function generateStaticParams() {
  return getAllThermodynamicModuleSlugs().map((slug) => ({ module: slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { module: moduleSlug } = await params;
  const mod = getThermodynamicModule(moduleSlug);

  if (!mod) {
    return {
      ...pageMetadata({
        title: "Module",
        description: "Thermodynamic computing module.",
        canonical: "/learn/thermodynamic",
      }),
      robots: { index: false, follow: false },
    };
  }

  return {
    ...pageMetadata({
      title: mod.title,
      description: `${mod.objectives[0]} Learn the theory with worked examples and practice problems.`,
      canonical: `/learn/thermodynamic/${mod.slug}`,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function ThermodynamicModulePage({ params }: ModulePageProps) {
  const { module: moduleSlug } = await params;
  const mod = getThermodynamicModule(moduleSlug);

  if (!mod) notFound();

  const problems = getThermodynamicModuleProblems(mod.moduleRef);
  const moduleIndex = thermodynamicModules.findIndex((m) => m.slug === mod.slug);
  const prevModule = moduleIndex > 0 ? thermodynamicModules[moduleIndex - 1] : null;
  const nextModule =
    moduleIndex < thermodynamicModules.length - 1
      ? thermodynamicModules[moduleIndex + 1]
      : null;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)]">
      <Container className="min-w-0 py-16 sm:py-20 lg:py-24">
        <article>
          <Reveal>
            <header>
              <div className="flex items-center gap-3">
                <Link
                  href="/learn/thermodynamic"
                  className="ak-label text-muted hover:text-ink"
                >
                  Thermodynamic Theory
                </Link>
                <span className="ak-label text-muted">/</span>
                <span className="ak-label text-ink">
                  {String(mod.index).padStart(2, "0")}
                </span>
              </div>

              <h1 className="ak-serif mt-4 text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {mod.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="ak-topic-tag">Week {mod.week}</span>
                <span className="ak-topic-tag">Module {mod.index} of 8</span>
              </div>
            </header>
          </Reveal>

          <Reveal>
            <section className="mt-10 border border-line p-6 sm:p-8">
              <h2 className="ak-serif text-xl leading-tight text-ink">What you will learn</h2>
              <ul className="mt-4 space-y-2">
                {mod.objectives.map((obj, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed">
                    <span className="ak-label mt-0.5 shrink-0 text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-muted">{obj}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="mt-10">
              <SectionHeader
                index="01"
                label="Core Ideas"
                title="Core Ideas"
              />
              <div className="mt-6">
                <TheoryContent content={mod.content} />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="mt-14 border border-line p-6 sm:p-8">
              <SectionHeader
                index="02"
                label="Worked Example"
                title={mod.example.title}
              />
              <div className="mt-6">
                <TheoryContent content={mod.example.problem} className="text-muted" />
              </div>
              <ol className="mt-6 space-y-4">
                {mod.example.steps.map((step, i) => (
                  <li key={i} className="border-l-2 border-line pl-4">
                    <TheoryContent content={step} />
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t border-line pt-6">
                <p className="ak-label text-ink">Result</p>
                <div className="mt-2">
                  <TheoryContent content={mod.example.result} className="text-muted" />
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="mt-14">
              <SectionHeader
                index="03"
                label="Check Yourself"
                title="Check Your Understanding"
                lede="Answer these questions in your own words before moving on. No answers are provided—this is for self-assessment."
              />
              <ol className="mt-6 space-y-4">
                {mod.checkYourself.map((question, i) => (
                  <li
                    key={i}
                    className="flex gap-4 border border-line p-4"
                  >
                    <span className="ak-label shrink-0 text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{question}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {problems.length > 0 && (
            <Reveal>
              <section className="mt-14">
                <SectionHeader
                  index="04"
                  label="Practice"
                  title="Related Problems"
                  lede={`${problems.length} problems related to this module. Test your understanding.`}
                />
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {problems.slice(0, 6).map((problem, i) => (
                    <li key={problem.slug}>
                      <Link
                        href={`/problems/thermodynamic-computing/${problem.slug}`}
                        className="ak-link-row flex items-start gap-4 py-4 px-2 sm:px-4"
                      >
                        <span className="ak-label mt-0.5 w-8 shrink-0 text-ink">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm text-ink">{problem.title}</h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <span
                              className="ak-difficulty-tag"
                              data-difficulty={problem.difficulty}
                            >
                              {problem.difficulty}
                            </span>
                          </div>
                        </div>
                        <span className="ak-label mt-0.5 shrink-0 text-muted">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {problems.length > 6 && (
                  <div className="mt-4">
                    <LinkButton href="/problems/thermodynamic-computing">
                      View all {problems.length} problems
                    </LinkButton>
                  </div>
                )}
              </section>
            </Reveal>
          )}
        </article>

        <Reveal>
          <nav
            className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2"
            aria-label="Adjacent modules"
          >
            {prevModule ? (
              <Link
                href={`/learn/thermodynamic/${prevModule.slug}`}
                className="ak-link-row bg-bg p-5"
              >
                <span className="ak-label">← Previous</span>
                <span className="mt-2 block text-sm text-ink">{prevModule.title}</span>
              </Link>
            ) : (
              <div className="bg-bg p-5">
                <span className="ak-label text-muted">Start of track</span>
              </div>
            )}
            {nextModule ? (
              <Link
                href={`/learn/thermodynamic/${nextModule.slug}`}
                className="ak-link-row bg-bg p-5 sm:text-right"
              >
                <span className="ak-label">Next →</span>
                <span className="mt-2 block text-sm text-ink">{nextModule.title}</span>
              </Link>
            ) : (
              <div className="bg-bg p-5 sm:text-right">
                <span className="ak-label text-muted">End of track</span>
              </div>
            )}
          </nav>
        </Reveal>

        <div className="mt-6">
          <Link href="/learn/thermodynamic" className="ak-label text-ink hover:underline">
            ← All thermodynamic modules
          </Link>
        </div>
      </Container>
    </div>
  );
}
