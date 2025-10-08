
'use server';

/**
 * @fileOverview An innovative AI flow that provides a daily dose of positive news and uplift.
 *
 * - getDailyUplift - A function that returns a positive news snippet and uplifting advice.
 * - DailyUpliftInput - The input type for the getDailyUplift function.
 * - DailyUpliftOutput - The return type for the getDailyUplift function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema: Takes user's condition to tailor news
const DailyUpliftInputSchema = z.object({
  condition: z.string().optional().describe("The user's diagnosed condition, e.g., 'Breast Cancer'."),
});
export type DailyUpliftInput = z.infer<typeof DailyUpliftInputSchema>;

// Output Schema: Provides a positive snippet and tailored advice
const DailyUpliftOutputSchema = z.object({
  title: z.string().describe("A cheerful title for the daily message, e.g., 'A Ray of Sunshine' or 'Today's Good News'."),
  newsSnippet: z.string().describe("A short, genuinely positive piece of news, an inspiring story, or an uplifting fact related to wellness or cancer research."),
  advice: z.string().describe('A short, compassionate, and actionable piece of advice related to the positive news.'),
});
export type DailyUpliftOutput = z.infer<typeof DailyUpliftOutputSchema>;

export async function getDailyUplift(
  input: DailyUpliftInput
): Promise<DailyUpliftOutput> {
  return dailyUpliftFlow(input);
}

// Prompt: Instructs the AI on how to find and frame positive news
const dailyUpliftPrompt = ai.definePrompt({
  name: 'dailyUpliftPrompt',
  input: { schema: DailyUpliftInputSchema },
  output: { schema: DailyUpliftOutputSchema },
  prompt: `You are a compassionate AI companion for cancer patients. Your task is to provide a daily piece of uplifting news or an inspiring story. Your tone should be light, delightful, and hopeful.

  Find a recent, verifiable piece of good news related to cancer research, survivor stories, or general wellness. If a condition is provided, try to find something relevant but always positive. AVOID scary statistics or complex medical jargon.

  {{#if condition}}
  User's Condition for context: {{{condition}}}
  {{/if}}

  Frame the news in a simple, happy, and easy-to-understand way.
  - Start with a delightful title.
  - Write a 1-2 sentence news snippet.
  - Provide a short, actionable piece of advice that connects to the feeling of hope from the news.

  Example Output:
  {
    "title": "A Little Spark of Progress!",
    "newsSnippet": "Did you know? Scientists are training sniffer dogs to detect cancer with amazing accuracy, paving the way for new, non-invasive tests!",
    "advice": "Isn't that clever? Progress comes in all forms. Today, take a moment to notice the small, amazing things around you."
  }

  Your response MUST be a valid JSON object adhering to the output schema.
  `,
});

// Flow: The main logic for generating the daily uplift
const dailyUpliftFlow = ai.defineFlow(
  {
    name: 'dailyUpliftFlow',
    inputSchema: DailyUpliftInputSchema,
    outputSchema: DailyUpliftOutputSchema,
  },
  async (input): Promise<DailyUpliftOutput> => {
    // HACKATHON MOCK: In a real app, this would call the LLM. Here, we provide a variety of mock responses for a reliable demo.
    console.log('Using mock logic for dailyUpliftFlow');

    const mockUplifts: DailyUpliftOutput[] = [
        {
            title: "Today's Good News!",
            newsSnippet: "A recent study showed that spending just 10 minutes in a garden or park can significantly boost mood and reduce stress. Nature is a powerful friend!",
            advice: "Your dose of nature is prescribed! If you can, find a comfortable spot near a window or a plant and take a few deep, peaceful breaths."
        },
        {
            title: "A Dash of Inspiration",
            newsSnippet: "In Australia, a community of knitters created thousands of warm blankets for chemotherapy patients, showing how small acts of kindness create massive waves of comfort.",
            advice: "Kindness is all around us. Today, let's look for it, and maybe even share a smile with someone. It's a gift we can all give."
        },
        {
            title: "A Spark of Progress",
            newsSnippet: `Researchers are developing "smart" therapies that can target cancer cells more precisely, leading to treatments that are both more effective and have fewer side effects.`,
            advice: "So many brilliant minds are working to make things better. Let this thought bring you a sense of hope and peace today."
        },
        {
            title: "A Moment of Delight",
            newsSnippet: "Did you know that laughter can actually trigger the release of endorphins, your body's natural feel-good chemicals? A good giggle is like medicine!",
            advice: "Why not watch a funny video or recall a happy memory that makes you smile? Your body and mind will thank you."
        }
    ];

    // Select a random uplift to make it feel fresh each time
    const randomUplift = mockUplifts[Math.floor(Math.random() * mockUplifts.length)];

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    return randomUplift;
  }
);
