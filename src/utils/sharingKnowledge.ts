import { ExperienceItem, ExperienceVideoConfig } from '../data/experiences';
import { Locale } from '../locales/types';

export type VideoPresentationState =
  | { mode: 'none' }
  | { mode: 'private-notice' }
  | { mode: 'playable'; src: string; poster: string };

/**
 * Extracts and orders the activities displayed inside Beyond Engineering > Sharing Knowledge
 * directly from the shared SELECTED_EXPERIENCES source of truth.
 */
export function getSharingKnowledgeActivities(
  experiences: ExperienceItem[]
): ExperienceItem[] {
  return experiences
    .filter((item) => typeof item.sharingKnowledgeOrder === 'number')
    .sort((a, b) => (a.sharingKnowledgeOrder ?? 0) - (b.sharingKnowledgeOrder ?? 0));
}

/**
 * Resolves how a presentation video block should render based on the data-level `isPublic` flag.
 */
export function resolveVideoPresentation(
  video?: ExperienceVideoConfig
): VideoPresentationState {
  if (!video) {
    return { mode: 'none' };
  }
  if (!video.isPublic || !video.src.trim()) {
    return { mode: 'private-notice' };
  }
  return {
    mode: 'playable',
    src: video.src,
    poster: video.poster,
  };
}

/**
 * Determines whether to show a Korean-original material note for non-Korean locales.
 */
export function shouldShowKoreanOriginalNote(
  locale: Locale,
  koreanOriginalOnly?: boolean
): boolean {
  return Boolean(koreanOriginalOnly && locale !== 'ko');
}

/**
 * Formats an activity index as two-digit editorial numbering (e.g., "01", "02").
 */
export function formatActivityNumber(index: number): string {
  return String(Math.max(1, index + 1)).padStart(2, '0');
}

/**
 * Checks that all items in a collection have unique IDs (guards against duplicated records).
 */
export function hasUniqueIds(items: Array<{ id: string }>): boolean {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
  }
  return true;
}
