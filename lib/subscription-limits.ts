// Define the types for subscription limits
export type SubscriptionTier = "Seedling" | "Forest Guardian" | "Jungle Master"

export interface SubscriptionLimits {
  documents_per_month: number | string
  ai_summary_chars: number | string
  flashcards_per_month: number | string
  quiz_generations?: number | string
  exam_generations: number | string
  voice_tutor_daily_seconds: number
}

// Define the limits for each subscription tier
export const SUBSCRIPTION_LIMITS: Record<SubscriptionTier, SubscriptionLimits> = {
  Seedling: {
    documents_per_month: 10,
    ai_summary_chars: 2000,
    flashcards_per_month: 20,
    exam_generations: 10,
    voice_tutor_daily_seconds: 120,
  },
  "Forest Guardian": {
    documents_per_month: 50,
    ai_summary_chars: "Unlimited",
    flashcards_per_month: "Unlimited",
    quiz_generations: "Unlimited",
    exam_generations: 30,
    voice_tutor_daily_seconds: 1800,
  },
  "Jungle Master": {
    documents_per_month: "Unlimited",
    ai_summary_chars: "Unlimited",
    flashcards_per_month: "Unlimited",
    quiz_generations: "Unlimited",
    exam_generations: "Unlimited",
    voice_tutor_daily_seconds: 3600,
  },
}

// Helper function to check if a user has reached their limit
export function hasReachedLimit(
  tier: SubscriptionTier,
  limitType: keyof SubscriptionLimits,
  currentUsage: number,
): boolean {
  const limit = SUBSCRIPTION_LIMITS[tier][limitType]

  if (limit === "Unlimited") return false

  return currentUsage >= (limit as number)
}

// Helper function to get the remaining usage
export function getRemainingUsage(
  tier: SubscriptionTier,
  limitType: keyof SubscriptionLimits,
  currentUsage: number,
): number | "Unlimited" {
  const limit = SUBSCRIPTION_LIMITS[tier][limitType]

  if (limit === "Unlimited") return "Unlimited"

  const remaining = (limit as number) - currentUsage
  return remaining > 0 ? remaining : 0
}

// Helper function to get a user-friendly message about limits
export function getLimitMessage(
  tier: SubscriptionTier,
  limitType: keyof SubscriptionLimits,
  currentUsage: number,
): string {
  const limit = SUBSCRIPTION_LIMITS[tier][limitType]

  if (limit === "Unlimited") {
    return "You have unlimited usage."
  }

  const remaining = (limit as number) - currentUsage

  if (remaining <= 0) {
    return `You've reached your ${limitType.replace(/_/g, " ")} limit for this month. Upgrade your plan for more.`
  }

  return `You have ${remaining} ${limitType.replace(/_/g, " ")} remaining this month.`
}

// Stub implementation of updateMonthlyUsage for usage in route handlers
export async function updateMonthlyUsage(
  userId: string,
  limitType: keyof SubscriptionLimits,
  incrementBy: number
): Promise<void> {
  // This is a stub placeholder. Replace with actual database logic.
  // Example implementation could use Prisma, Mongoose, etc.
  // await db.user.update({ ... });
  return
}

/**
 * Helper async function to check subscription limits for a user for a particular limitType.
 * Returns true if the user can perform the action, false if the limit has been reached.
 * This is a placeholder and should be replaced with actual database logic in production.
 */
export async function checkSubscriptionLimits(
  userId: string,
  limitType: keyof SubscriptionLimits,
): Promise<boolean> {
  // TODO: Replace this stub with code that fetches actual usage/tier from your database

  // For demonstration: Assume we fetch this for the user
  // e.g., const { tier, usage } = await db.getUserSubscriptionAndUsage(userId)
  // Here, we'll mock example values:
  const tier: SubscriptionTier = "Seedling" // Default for stub
  const currentUsage = 0 // Default (no usage for stub)

  return !hasReachedLimit(tier, limitType, currentUsage)
}