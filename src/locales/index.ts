import { ko } from './ko';
import { en } from './en';
import { zh } from './zh';
import { Locale, LocalizedText, UIStrings } from './types';

export const locales: Record<Locale, UIStrings> = { ko, en, zh };

export const SUPPORTED_LOCALES: Locale[] = ['ko', 'en', 'zh'];

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export type { Locale, LocalizedText, UIStrings };
