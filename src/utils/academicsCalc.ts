import { CreditTrackerRow, SemesterRecord } from '../data/academics';

export type CreditRowStatus = 'met' | 'inProgress' | 'reference';

export interface ComputedCreditRow extends CreditTrackerRow {
  remaining: number | null;
  progress: number | null;
  status: CreditRowStatus;
}

export type CreditTrackerFilter = 'all' | 'unmet' | 'major' | 'general';

export function computeCreditRow(row: CreditTrackerRow): ComputedCreditRow {
  if (row.required === null) {
    return {
      ...row,
      remaining: null,
      progress: null,
      status: 'reference',
    };
  }
  const remaining = Math.max(0, row.required - row.earned);
  const progress = Math.min(100, (row.earned / row.required) * 100);
  const status: CreditRowStatus = remaining === 0 ? 'met' : 'inProgress';

  return {
    ...row,
    remaining,
    progress,
    status,
  };
}

export function sumEarnedCredits(rows: CreditTrackerRow[]): number {
  return rows.reduce((sum, row) => sum + row.earned, 0);
}

export function computePriorAuditProgress(earned: number, priorThreshold: number): number {
  if (priorThreshold <= 0) return 0;
  return Number(((earned / priorThreshold) * 100).toFixed(1));
}

export function filterCreditRows(
  rows: ComputedCreditRow[],
  filter: CreditTrackerFilter
): ComputedCreditRow[] {
  switch (filter) {
    case 'unmet':
      return rows.filter((r) => r.remaining !== null && r.remaining > 0);
    case 'major':
      return rows.filter((r) => r.group === 'major');
    case 'general':
      return rows.filter((r) => r.group === 'general');
    case 'all':
    default:
      return rows;
  }
}

export function getRegularSemesters(records: SemesterRecord[]): SemesterRecord[] {
  return records.filter((r) => r.isRegular && r.gpa !== null);
}
