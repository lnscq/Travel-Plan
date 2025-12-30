import { z } from "zod";

export const userInputSchema = z.object({
  userInput: z.string().min(1, "请输入旅游需求"),
  peopleCount: z.number().min(1).max(20),
  budgetPreference: z.enum(["budget", "normal", "luxury"]),
  accommodation: z.enum(["hotel", "hostel", "homestay"]),
  intensity: z.enum(["relaxed", "moderate", "intense"]),
  interests: z.array(z.string()),
  expectedBudget: z.number().min(100).max(100000)
});

export type UserInput = z.infer<typeof userInputSchema>;