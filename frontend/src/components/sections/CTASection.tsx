import { FiArrowRight } from 'react-icons/fi';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export const CTASection = ({
  title = 'Ready to digitalize your roads?',
  subtitle = 'Book a live demonstration of the Road Management System and see AI-powered traffic control in action.',
}: CTASectionProps) => (
  <section className="section">
    <div className="container-rms">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy-gradient px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-pink-soft/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-pink-soft/10 blur-3xl" aria-hidden />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/70">{subtitle}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/contact?type=demo" variant="accent">
              Request a Demo <FiArrowRight aria-hidden />
            </ButtonLink>
            <ButtonLink to="/contact?type=sales" variant="outline" className="!border-white/30 !text-white hover:!bg-white/10">
              Talk to Sales
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
