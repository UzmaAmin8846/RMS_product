import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { Logo } from '@/components/ui/Logo';
import { NAV_LINKS, SITE } from '@/lib/content';

export const Footer = () => (
  <footer className="bg-navy-gradient text-white">
    <div className="container-rms grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div className="lg:col-span-1">
        <Logo light />
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
          {SITE.fullName} — {SITE.tagline.toLowerCase()}. Developed by {SITE.developer}.
        </p>
        <p className="mt-3 text-xs text-pink-soft">
          {SITE.distributor} is the sole authorised distributor, operating nation-wide.
        </p>
      </div>

      <nav aria-label="Footer">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-pink-soft">Explore</h3>
        <ul className="mt-4 space-y-2">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm text-white/70 transition hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-pink-soft">Inquiries</h3>
        <ul className="mt-4 space-y-2 text-sm text-white/70">
          <li><Link to="/contact?type=sales" className="hover:text-white">Talk to sales</Link></li>
          <li><Link to="/contact?type=demo" className="hover:text-white">Request a demo</Link></li>
        </ul>
      </div>

      <address className="not-italic">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-pink-soft">Contact</h3>
        <ul className="mt-4 space-y-3 text-sm text-white/70">
          <li className="flex items-center gap-3">
            <FiMail className="text-pink-soft" aria-hidden />
            <a href={`mailto:${SITE.email}`} className="hover:text-white break-all">{SITE.email}</a>
          </li>
          <li className="flex items-center gap-3">
            <FiPhone className="text-pink-soft" aria-hidden />
            <a href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`} className="hover:text-white">{SITE.phone}</a>
          </li>
          <li className="flex items-center gap-3">
            <FiMapPin className="text-pink-soft" aria-hidden />
            <span>{SITE.address}</span>
          </li>
        </ul>
      </address>
    </div>

    <div className="border-t border-white/10">
      <div className="container-rms flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/60 sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.distributor}. All rights reserved.</p>
        <p>Road Management System · {SITE.year}</p>
      </div>
    </div>
  </footer>
);
