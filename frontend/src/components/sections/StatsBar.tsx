import { Reveal } from '@/components/ui/Reveal';
import { STATS } from '@/lib/content';

export const StatsBar = () => (
  <section className="relative -mt-10 px-4">
    <div className="container-rms">
      <Reveal>
        <dl className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{s.value}</dd>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);
