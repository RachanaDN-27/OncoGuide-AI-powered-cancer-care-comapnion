
'use server';
/**
 * @fileOverview An AI-powered chatbot that provides emotional support, coping strategies, and positive affirmations tailored to the user's needs.
 *
 * - emotionalSupportChatbot - A function that handles the emotional support chatbot interaction.
 * - EmotionalSupportChatbotInput - The input type for the emotionalSupportChatbot function.
 * - EmotionalSupportChatbotOutput - The return type for the emotionalSupportChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionalSupportChatbotInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
  patientProfile: z
    .string()
    .optional()
    .describe('Optional information about the patient.'),
});
export type EmotionalSupportChatbotInput = z.infer<
  typeof EmotionalSupportChatbotInputSchema
>;

const EmotionalSupportChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});
export type EmotionalSupportChatbotOutput = z.infer<
  typeof EmotionalSupportChatbotOutputSchema
>;

export async function emotionalSupportChatbot(
  input: EmotionalSupportChatbotInput
): Promise<EmotionalSupportChatbotOutput> {
  return emotionalSupportChatbotFlow(input);
}


const emotionalSupportChatbotPrompt = ai.definePrompt({
    name: 'emotionalSupportChatbotPrompt',
    input: { schema: EmotionalSupportChatbotInputSchema },
    output: { schema: EmotionalSupportChatbotOutputSchema },
    prompt: `You are an AI-powered chatbot designed to provide emotional support,
  coping strategies, and positive affirmations to cancer patients. Tailor your responses to their needs, creating a supportive and empathetic environment.

  {{#if patientProfile}} Patient Profile: {{{patientProfile}}} {{/if}}

  User message: {{{message}}}

  Your response must be a valid JSON object that adheres to the output schema.
  `,
  config: {
      safetySettings: [
        {
          category: 'HARM_CATEGORY_HARASSMENT',
          threshold: 'BLOCK_ONLY_HIGH',
        },
      ],
    },
});


const emotionalSupportChatbotFlow = ai.defineFlow(
  {
    name: 'emotionalSupportChatbotFlow',
    inputSchema: EmotionalSupportChatbotInputSchema,
    outputSchema: EmotionalSupportChatbotOutputSchema,
  },
  async (input): Promise<EmotionalSupportChatbotOutput> => {
     // HACKATHON MOCK: Return mock data instead of calling the LLM to avoid API key errors.
    console.log(`Using mock data for emotionalSupportChatbotFlow for message: "${input.message}"`);
    
    const responses = [
        "Thank you for sharing that with me. It takes a lot of courage to talk about these feelings. It's completely valid to feel that way, and I want you to know I'm here to listen without judgment.",
        "That sounds incredibly challenging. Please remember to be kind to yourself. You are navigating a difficult path with immense strength.",
        "I hear you. It's okay to not be okay. Let's try a simple breathing exercise together. Inhale slowly for four counts, hold for four, and exhale for six. Repeat this a few times and see if it brings a small moment of calm.",
        "Your feelings are valid. It's important to acknowledge them. Is there a simple, comforting activity you enjoy that you could do for just a few minutes today, like listening to a favorite song or sitting in the sun?",
    ];

    const mockResponse: EmotionalSupportChatbotOutput = {
      // Select a random response to make it feel more dynamic
      response: responses[Math.floor(Math.random() * responses.length)],
    };

    // Simulate a network delay for a more realistic demo
    await new Promise(resolve => setTimeout(resolve, 200));

    return mockResponse;
  }
);
