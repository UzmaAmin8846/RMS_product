import { FiCheck } from 'react-icons/fi';
import { Seo } from '@/components/Seo';
import { PageHeader } from '@/components/sections/PageHeader';
import { CTASection } from '@/components/sections/CTASection';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { PRICING } from '@/lib/content';
import { cn } from '@/lib/format';

const FAQ = [
  {
    q: 'Does RMS require proprietary cameras?',
    a: 'No. RMS works with standard IP cameras, so you can scale from one junction to a city-wide network without replacing hardware at every pole.',
  },
  {
    q: 'Can RMS control traffic signals?',
    a: 'Yes. RMS integrates with traffic signals for adaptive control, reallocating green time toward demand using live AI insight.',
  },
  {
    q: 'How is pricing determined?',
    a: 'Pricing is tailored to the number of camera feeds, deployment scope, and support level. Contact our distributor ISD for a quote.',
  },
];

const Pricing = () => (
  <>
    <Seo
      title="Pricing"
      description="Flexible RMS pricing — pilot a single junction, scale across a city, or deploy nation-wide via ISD."
      path="/pricing"
    />
    <PageHeader
      eyebrow="Pricing"
      title="Plans that scale with your network"
      description="Every deployment is unique. Start with a pilot and grow to nation-wide coverage."
    />

    <section className="section">
      <div className="container-rms grid items-stretch gap-6 lg:grid-cols-3">
        {PRICING.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.07}>
            <div
              className={cn(
                'relative flex h-full flex-col rounded-3xl p-8',
                tier.highlighted
                  ? 'bg-navy-gradient text-white shadow-glass-lg ring-2 ring-pink-soft'
                  : 'card',
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink-soft px-3 py-1 text-xs font-bold text-navy">
                  Most popular
                </span>
              )}
              <h2 className={cn('text-lg font-bold', tier.highlighted ? 'text-white' : 'text-navy')}>
                {tier.name}
              </h2>
              <p className={cn('mt-1 text-sm', tier.highlighted ? 'text-white/70' : 'text-slate-500')}>
                {tier.blurb}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className={cn('font-display text-4xl font-extrabold', tier.highlighted ? 'text-white' : 'text-navy')}>
                  {tier.price}
                </span>
                <span className={cn('text-sm', tier.highlighted ? 'text-white/60' : 'text-slate-400')}>
                  / {tier.cadence}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span
                      className={cn(
                        'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full',
                        tier.highlighted ? 'bg-pink-soft text-navy' : 'bg-pink-light text-navy',
                      )}
                    >
                      <FiCheck className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span className={cn('text-sm', tier.highlighted ? 'text-white/90' : 'text-ink')}>{f}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                to="/contact?type=sales"
                variant={tier.highlighted ? 'accent' : 'outline'}
                className="mt-8 w-full"
              >
                {tier.cta}
              </ButtonLink>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="section pt-0">
      <div className="container-rms mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {FAQ.map((item) => (
            <details key={item.q} className="card group p-6">
              <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="text-pink-500 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </>
);

export default Pricing;
