import { Seo } from '@/components/Seo';
import { ButtonLink } from '@/components/ui/Button';

const NotFound = () => (
  <>
    <Seo title="Page not found" noindex />
    <section className="flex min-h-[70vh] items-center justify-center bg-hero-radial">
      <div className="container-rms text-center">
        <p className="font-display text-7xl font-extrabold text-gradient sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          The road you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink to="/" variant="accent">Back home</ButtonLink>
          <ButtonLink to="/contact" variant="outline" className="!border-white/30 !text-white hover:!bg-white/10">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
