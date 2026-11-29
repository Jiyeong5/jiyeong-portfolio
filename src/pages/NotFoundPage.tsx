import { useLanguage } from '../context/LanguageContext';
import { GertinButton } from '../components/GertinButton';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-[720px] px-5 py-28 text-center">
      <p className="font-data text-xs font-semibold tracking-widest text-[#6D4EA6]">
        {t.pages.notFound.code}
      </p>
      <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#211B2C]">
        {t.pages.notFound.title}
      </h1>
      <p className="mt-4 text-sm text-[#5B526B]">{t.pages.notFound.description}</p>
      <div className="mt-8">
        <GertinButton to="/" variant="dark">
          {t.pages.notFound.backHome}
        </GertinButton>
      </div>
    </div>
  );
}
