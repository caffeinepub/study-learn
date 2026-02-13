/**
 * Mastery level labels based on accuracy percentage
 */
export type MasteryLevel = 'Beginner' | 'Developing' | 'Proficient' | 'Mastered';

/**
 * Determine mastery level from accuracy percentage
 * Beginner: 0-49%
 * Developing: 50-74%
 * Proficient: 75-89%
 * Mastered: 90-100%
 */
export function getMasteryLevel(accuracyPercent: number): MasteryLevel {
  if (accuracyPercent >= 90) {
    return 'Mastered';
  } else if (accuracyPercent >= 75) {
    return 'Proficient';
  } else if (accuracyPercent >= 50) {
    return 'Developing';
  } else {
    return 'Beginner';
  }
}

/**
 * Get color class for mastery level badge
 */
export function getMasteryColor(level: MasteryLevel): string {
  switch (level) {
    case 'Mastered':
      return 'bg-success/10 text-success border-success/20';
    case 'Proficient':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'Developing':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'Beginner':
      return 'bg-muted text-muted-foreground border-border';
  }
}
