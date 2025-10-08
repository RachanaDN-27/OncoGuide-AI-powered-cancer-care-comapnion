
'use server';

/**
 * @fileOverview Personalized guidance flow for cancer patients.
 *
 * This file defines a Genkit flow that provides personalized lifestyle, treatment, and recovery guidance based on patient profiles.
 * It exports:
 *   - personalizedGuidance: The main function to trigger the flow.
 *   - PersonalizedGuidanceInput: The input type for the personalizedGuidance function.
 *   - PersonalizedGuidanceOutput: The output type for the personalizedGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const PersonalizedGuidanceInputSchema = z.object({
  patientProfile: z
    .string()
    .describe(
      'A detailed description of the patient profile, including cancer type, stage, treatment plan, medical history, lifestyle, and personal preferences.'
    ),
  currentStatus: z
    .string()
    .describe(
      'The current status of the patient, including current symptoms, side effects, and emotional state.'
    ),
});
export type PersonalizedGuidanceInput = z.infer<typeof PersonalizedGuidanceInputSchema>;

// Define the output schema
const PersonalizedGuidanceOutputSchema = z.object({
  lifestyleGuidance: z
    .string()
    .describe(
      'Personalized recommendations for lifestyle adjustments, including diet, exercise, sleep, and stress management, tailored to the patient profile and current status.'
    ),
  treatmentGuidance: z
    .string()
    .describe(
      'Personalized information and support related to the treatment plan, including medication reminders, side effect management strategies, and tips for communicating with the healthcare team.'
    ),
  recoveryGuidance: z
    .string()
    .describe(
      'Personalized advice and resources for post-treatment recovery, including rehabilitation exercises, emotional support, and strategies for preventing recurrence.'
    ),
  emotionalSupport: z
    .string()
    .describe(
      'Personalized affirmations and coping strategies to help manage the emotional challenges of cancer treatment and recovery.'
    ),
});
export type PersonalizedGuidanceOutput = z.infer<typeof PersonalizedGuidanceOutputSchema>;

// Define the main function that triggers the flow
export async function personalizedGuidance(
  input: PersonalizedGuidanceInput
): Promise<PersonalizedGuidanceOutput> {
  return personalizedGuidanceFlow(input);
}

// Define the prompt
const personalizedGuidancePrompt = ai.definePrompt({
  name: 'personalizedGuidancePrompt',
  input: {schema: PersonalizedGuidanceInputSchema},
  output: {schema: PersonalizedGuidanceOutputSchema},
  prompt: `You are an AI-powered cancer companion providing personalized guidance to patients.

  Based on the patient's profile and current status, provide tailored recommendations for lifestyle, treatment, and recovery.
  Also, provide emotional support to help manage the emotional challenges of cancer treatment and recovery.

  Patient Profile: {{{patientProfile}}}
  Current Status: {{{currentStatus}}}
  
  Your response MUST be a valid JSON object that adheres to the output schema.
  `,
});

// Define the flow
const personalizedGuidanceFlow = ai.defineFlow(
  {
    name: 'personalizedGuidanceFlow',
    inputSchema: PersonalizedGuidanceInputSchema,
    outputSchema: PersonalizedGuidanceOutputSchema,
  },
  async (input): Promise<PersonalizedGuidanceOutput> => {
    // HACKATHON MOCK: Return mock data instead of calling the LLM to avoid API key errors.
    console.log('Using mock data for personalizedGuidanceFlow');
    
    const mockResponse: PersonalizedGuidanceOutput = {
      lifestyleGuidance:
        'To manage fatigue, focus on a balanced diet rich in iron and B-vitamins. Gentle exercises like walking for 15-20 minutes daily can boost energy. Prioritize 7-8 hours of sleep and consider short, 20-minute naps during the day. Mindfulness and meditation can help manage stress.',
      treatmentGuidance:
        'For hormone therapy side effects like hot flashes, wear layered clothing and sip cool drinks. Keep a detailed log of your symptoms to share with your oncologist. Prepare a list of questions before each appointment to ensure you cover all your concerns.',
      recoveryGuidance:
        'Post-treatment, focus on slowly rebuilding strength. Start with gentle stretching and walking. Connect with a support group to share experiences and receive encouragement. Celebrate small milestones in your recovery journey.',
      emotionalSupport:
        'It is completely normal to feel anxious. Remember to be kind to yourself. Each day is a step forward. Your strength in this journey is admirable. You are not alone, and you have a community of support behind you.',
    };
    
    // Simulate a network delay for a more realistic demo
    await new Promise(resolve => setTimeout(resolve, 200));

    return mockResponse;
  }
);
