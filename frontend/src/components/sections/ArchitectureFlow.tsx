import { FiChevronRight } from 'react-icons/fi';
import { Reveal } from '@/components/ui/Reveal';
import { ARCHITECTURE } from '@/lib/content';

export const ArchitectureFlow = () => (
  <section className="section bg-navy-gradient text-white">
    <div className="container-rms">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-pink-soft ring-1 ring-pink-soft/30">
          System Architecture
        </span>
        <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          From camera to control room
        </h2>
        <p className="mt-3 text-white/70">
          Real-time camera feeds are processed by AI, stored, visualized, and acted upon — end to end.
        </p>
      </Reveal>

      <ol className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {ARCHITECTURE.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.05}>
            <li className="relative flex h-full flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink-soft px-2.5 py-0.5 text-xs font-bold text-navy">
                {i + 1}
              </span>
              <div className="mt-2 grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-pink-soft">
                <step.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="mt-3 text-sm font-bold text-white">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{step.description}</p>
              {i < ARCHITECTURE.length - 1 && (
                <FiChevronRight
                  className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-pink-soft lg:block"
                  aria-hidden
                />
              )}
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
