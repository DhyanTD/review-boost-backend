export interface PromptInput {
  businessName: string;
  category: string;
  city: string;
  specialties: string;
  rating: number;
  aiLanguage: string;
  aiTone: string;
}

export function buildReviewPrompt(input: PromptInput): string {
  return `Generate a short Google review.

Business name: ${input.businessName}
Category: ${input.category}
City: ${input.city}
Specialties: ${input.specialties}

Rating: ${input.rating} stars

Language: ${input.aiLanguage}
Tone: ${input.aiTone}

The review should sound natural and authentic, 1-2 sentences long.`;
}
