import { Reveal } from '@/components/ui/Reveal';
import { FEATURES, type Feature } from '@/lib/content';

interface FeatureGridProps {
  items?: Feature[];
  title?: string;
  subtitle?: string;
}

export const FeatureGrid = ({
  items = FEATURES,
  title = 'Product Features',
  subtitle = 'Everything you need to monitor, predict, and control traffic — autonomously.',
}: FeatureGridProps) => (
  <section className="section">
    <div className="container-rms">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="chip">Capabilities</span>
        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-slate-500">{subtitle}</p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06}>
            <article className="card group h-full p-6 transition hover:-translate-y-1 hover:shadow-glass-lg">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-pink-soft transition group-hover:bg-pink-soft group-hover:text-navy">
                <f.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
