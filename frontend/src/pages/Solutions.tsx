import { FiCheck, FiArrowRight } from 'react-icons/fi';
import { Seo } from '@/components/Seo';
import { PageHeader } from '@/components/sections/PageHeader';
import { ArchitectureFlow } from '@/components/sections/ArchitectureFlow';
import { CTASection } from '@/components/sections/CTASection';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { SOLUTIONS } from '@/lib/content';

const Solutions = () => (
  <>
    <Seo
      title="Solutions"
      description="RMS solutions for smart intersections, corridor monitoring, incident management, and city-wide traffic analytics."
      path="/solutions"
    />
    <PageHeader
      eyebrow="Solutions"
      title="Built for every traffic challenge"
      description="From a single smart intersection to nation-wide deployments, RMS adapts to your operational needs."
    />

    <section className="section">
      <div className="container-rms grid gap-6 md:grid-cols-2">
        {SOLUTIONS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <article className="card h-full p-7">
              <p className="text-sm font-semibold text-pink-600">{s.outcome}</p>
              <h2 className="mt-1 text-2xl font-bold text-navy">{s.title}</h2>
              <ul className="mt-5 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pink-light text-navy">
                      <FiCheck className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span className="text-sm text-ink">{p}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink to="/contact?type=sales" variant="ghost" className="mt-6 !px-0">
                Discuss this solution <FiArrowRight aria-hidden />
              </ButtonLink>
            </article>
          </Reveal>
        ))}
      </div>
    </section>

    <ArchitectureFlow />
    <CTASection />
  </>
);

export default Solutions;
