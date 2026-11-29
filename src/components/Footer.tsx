import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_CONFIG } from '../data/contact';
import { PROFILE } from '../data/profile';

export function Footer() {
  const { t, pick } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#211B2C]/8 bg-[#FAF9FC] pt-16 pb-10 text-[#211B2C]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          {/* Column 1: Main links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#5B526B]">
              {t.footer.mainLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#211B2C]/85">
              <li>
                <Link to="/" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.academics}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.projects}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Explore links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#5B526B]">
              {t.footer.exploreLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#211B2C]/85">
              <li>
                <Link to="/research" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.research}
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.experiences}
                </Link>
              </li>
              <li>
                <Link to="/archive" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.archive}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#6D4EA6] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Privacy Notice */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#5B526B]">
                {t.footer.contactTitle}
              </h2>
              <p className="mt-3 font-editorial text-2xl text-[#211B2C]">
                {pick(PROFILE.closingSlogan)}
              </p>
              {CONTACT_CONFIG.gmail && (
                <a
                  href={`mailto:${CONTACT_CONFIG.gmail}`}
                  className="mt-2 inline-block text-sm font-medium text-[#6D4EA6] underline decoration-[#9273C9]/40 underline-offset-4 hover:decoration-[#6D4EA6]"
                >
                  {CONTACT_CONFIG.gmail}
                </a>
              )}
              <p className="mt-4 text-xs leading-relaxed text-[#5B526B] max-w-md">
                {t.footer.privacyNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#211B2C]/8 pt-4">
              <p className="text-xs text-[#5B526B]">{t.footer.copyright}</p>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B526B] hover:text-[#211B2C] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] rounded px-2 py-1"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>{t.footer.backToTop}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Signature Gertin-style oversized editorial brand mark */}
        <div className="border-t border-[#211B2C]/8 pt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-editorial text-6xl sm:text-7xl md:text-8xl font-medium tracking-tight text-[#211B2C] leading-none">
              {PROFILE.brand}
            </span>
            <span className="text-xs sm:text-sm text-[#5B526B] tracking-wide">
              {PROFILE.subtitle}
            </span>
          </div>
          <p className="text-xs text-[#5B526B]">
            {PROFILE.displayName} · {pick(PROFILE.university)}
          </p>
        </div>
      </div>
    </footer>
  );
}
