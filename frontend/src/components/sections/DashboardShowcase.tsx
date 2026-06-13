import { FiCheck } from 'react-icons/fi';
import { Reveal } from '@/components/ui/Reveal';
import { DashboardMock } from '@/components/visuals/DashboardMock';
import { ButtonLink } from '@/components/ui/Button';
import { SITE } from '@/lib/content';

const POINTS = [
  'Real-time traffic statistics, updated continuously',
  'Vehicle classification by type and direction',
  'Live vehicle detection overlaid on camera feeds',
  'Trend charts for spotting recurring congestion',
];

export const DashboardShowcase = () => (
  <section className="section">
    <div className="container-rms grid items-center gap-12 lg:grid-cols-2">
      <Reveal>
        <span className="chip">Web Dashboard</span>
        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          One pane of glass for traffic operations
        </h2>
        <p className="mt-4 text-slate-500">{SITE.whyChoose}</p>
        <ul className="mt-6 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pink-soft text-navy">
                <FiCheck className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="text-sm text-ink">{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink to="/features" variant="primary">
            Explore the platform
          </ButtonLink>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <DashboardMock />
      </Reveal>
    </div>
  </section>
);
