import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { ButtonLink } from '@/components/ui/Button';
import { HeroVisual } from '@/components/visuals/HeroVisual';
import { SITE } from '@/lib/content';

export const Hero = () => (
  <section className="relative overflow-hidden bg-hero-radial">
    {/* Decorative grid */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.07]"
      style={{
        backgroundImage:
          'linear-gradient(#F9A8D4 1px, transparent 1px), linear-gradient(90deg, #F9A8D4 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
      aria-hidden
    />

    <div className="container-rms relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
      <div>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-pink-soft ring-1 ring-pink-soft/30"
        >
          ● {SITE.tagline}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Digitalizing traffic with <span className="text-gradient">Artificial Intelligence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
        >
          {SITE.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <ButtonLink to="/contact?type=demo" variant="accent">
            Request Demo <FiArrowRight aria-hidden />
          </ButtonLink>
          <ButtonLink
            to="/Broucher.png"
            download
            variant="outline"
            className="!border-white/30 !text-white hover:!bg-white/10"
          >
            <FiDownload aria-hidden /> Download Brochure
          </ButtonLink>
        </motion.div>

        <p className="mt-6 text-sm text-white/50">
          Developed by {SITE.developer} · Distributed nation-wide by {SITE.distributor}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.6 }}
      >
        <HeroVisual />
      </motion.div>
    </div>
  </section>
);
