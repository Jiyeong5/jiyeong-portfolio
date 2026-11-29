import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_CONFIG } from '../data/contact';
import { PROFILE } from '../data/profile';
import { GertinButton } from '../components/GertinButton';

export function ContactPage() {
  const { t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!CONTACT_CONFIG.gmail) return;
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.gmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const hasExternalLinks = Boolean(
    CONTACT_CONFIG.githubUrl || CONTACT_CONFIG.linkedinUrl || CONTACT_CONFIG.naverEmail
  );

  return (
    <div className="bg-[#FAF9FC] pb-24">
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.contact}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.contact.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.contact.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 pt-14 space-y-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Direct Confirmed Email Card */}
          {CONTACT_CONFIG.gmail && (
            <section className="rounded-2xl border border-[#211B2C]/8 bg-white p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                  {t.pages.contact.directTitle}
                </p>
                <p className="mt-2 text-xs text-[#5B526B]">{t.pages.contact.emailLabel}</p>
                <p className="mt-4 font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C] break-all">
                  {CONTACT_CONFIG.gmail}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#5B526B]">
                  {t.pages.contact.emailNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <GertinButton
                  href={`mailto:${CONTACT_CONFIG.gmail}`}
                  variant="dark"
                  icon={<Mail className="h-4 w-4" />}
                >
                  {t.pages.contact.sendEmail}
                </GertinButton>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#211B2C]/12 bg-[#F4F1FA] px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:bg-[#E5DAFA]/70 transition-colors"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? t.pages.contact.copied : t.pages.contact.copyEmail}</span>
                </button>
              </div>
            </section>
          )}

          {/* Documents & Personal Introduction Card */}
          <section className="rounded-2xl border border-[#211B2C]/8 bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                {t.pages.contact.documentsTitle}
              </p>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C]">
                {t.pages.contact.introDocTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5B526B]">
                {t.pages.contact.introDocDesc}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GertinButton to="/about" variant="soft">
                {t.pages.contact.introDocCta}
              </GertinButton>

              {/* Conditionally render Public CV PDF button ONLY when configured */}
              {CONTACT_CONFIG.cvPdfUrl && (
                <GertinButton
                  href={CONTACT_CONFIG.cvPdfUrl}
                  variant="dark"
                  download
                  icon={<Download className="h-4 w-4" />}
                >
                  {t.pages.contact.cvButton}
                </GertinButton>
              )}
            </div>
          </section>
        </div>

        {/* External Links (Conditionally Rendered — No Dummy # Links) */}
        <section className="rounded-2xl border border-[#211B2C]/8 bg-[#F4F1FA]/75 p-7 sm:p-8">
          <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
            {t.pages.contact.linksTitle}
          </h2>

          {hasExternalLinks ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {CONTACT_CONFIG.githubUrl && (
                <a
                  href={CONTACT_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#211B2C]/12 bg-white px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:border-[#9273C9]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#5B526B]" />
                </a>
              )}
              {CONTACT_CONFIG.linkedinUrl && (
                <a
                  href={CONTACT_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#211B2C]/12 bg-white px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:border-[#9273C9]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#5B526B]" />
                </a>
              )}
              {CONTACT_CONFIG.naverEmail && (
                <a
                  href={`mailto:${CONTACT_CONFIG.naverEmail}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#211B2C]/12 bg-white px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:border-[#9273C9]"
                >
                  <span>{CONTACT_CONFIG.naverEmail}</span>
                </a>
              )}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-[#5B526B]">
              {t.pages.contact.pendingLinksNote}
            </p>
          )}
        </section>

        {/* Closing Slogan Signature */}
        <div className="pt-6 text-center">
          <p className="font-editorial text-3xl sm:text-4xl italic text-[#211B2C]">
            {pick(PROFILE.closingSlogan)}
          </p>
        </div>
      </div>
    </div>
  );
}
