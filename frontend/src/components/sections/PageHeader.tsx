import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

/** Consistent hero band for interior pages. */
export const PageHeader = ({ eyebrow, title, description, children }: PageHeaderProps) => (
  <section className="bg-hero-radial">
    <div className="container-rms py-16 text-center sm:py-20">
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-pink-soft ring-1 ring-pink-soft/30"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-5xl"
      >
        {title}
      </motion.h1>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-lg text-white/75"
        >
          {description}
        </motion.p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </div>
  </section>
);
