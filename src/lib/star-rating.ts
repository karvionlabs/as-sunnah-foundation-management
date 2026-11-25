/**
 * Calculates internal admin star rating (1 to 5 stars) based on accumulated points and consistency.
 *
 * Internal Rating Brackets:
 * - 5 Stars: 250+ points (Outstanding active leadership)
 * - 4 Stars: 150 - 249 points (Very consistent field participation)
 * - 3 Stars: 80 - 149 points (Good steady engagement)
 * - 2 Stars: 30 - 79 points (Basic involvement)
 * - 1 Star: < 30 points (Initial stage / low activity)
 *
 * NOTE: Strictly confidential to headquarters administrators!
 */
export function calculateInternalStars(totalPoints: number): number {
  if (totalPoints >= 250) return 5;
  if (totalPoints >= 150) return 4;
  if (totalPoints >= 80) return 3;
  if (totalPoints >= 30) return 2;
  return 1;
}

/**
 * Checks whether an imam or trainee is inactive (> 60 days without response)
 */
export function isTraineeInactive(lastActiveAt: Date): boolean {
  const sixtyDaysInMs = 60 * 24 * 60 * 60 * 1000;
  const elapsed = Date.now() - new Date(lastActiveAt).getTime();
  return elapsed > sixtyDaysInMs;
}
