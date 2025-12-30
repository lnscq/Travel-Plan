import { z } from "zod";

export const activitySchema = z.object({
  time: z.string(),
  name: z.string(),
  description: z.string(),
  cost: z.number().min(0)
});

export const dayItinerarySchema = z.object({
  day: z.number().min(1),
  activities: z.array(activitySchema),
  dayBudget: z.number().min(0)
});

export const budgetBreakdownSchema = z.object({
  accommodation: z.number().min(0),
  transportation: z.number().min(0),
  food: z.number().min(0),
  activities: z.number().min(0),
  shopping: z.number().min(0),
  other: z.number().min(0)
});

export const outputSchema = z.object({
  itinerary: z.array(dayItinerarySchema),
  totalBudget: z.number().min(0),
  budgetBreakdown: budgetBreakdownSchema,
  optimizationSuggestions: z.array(z.string())
});

export type Activity = z.infer<typeof activitySchema>;
export type DayItinerary = z.infer<typeof dayItinerarySchema>;
export type BudgetBreakdown = z.infer<typeof budgetBreakdownSchema>;
export type OutputResult = z.infer<typeof outputSchema>;