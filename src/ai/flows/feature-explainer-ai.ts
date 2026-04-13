'use server';
/**
 * @fileOverview An AI agent that explains KongoSchool modules and features.
 *
 * - explainFeature - A function that handles the explanation process.
 * - FeatureExplainerInput - The input type for the explainFeature function.
 * - FeatureExplainerOutput - The return type for the explainFeature function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FeatureExplainerInputSchema = z.object({
  question: z.string().describe('The user\u0027s question about KongoSchool modules or features.'),
});
export type FeatureExplainerInput = z.infer<typeof FeatureExplainerInputSchema>;

const FeatureExplainerOutputSchema = z.object({
  explanation: z.string().describe('A concise and personalized explanation of the requested module or feature in French.'),
});
export type FeatureExplainerOutput = z.infer<typeof FeatureExplainerOutputSchema>;

export async function explainFeature(input: FeatureExplainerInput): Promise<FeatureExplainerOutput> {
  return featureExplainerFlow(input);
}

const featureExplainerPrompt = ai.definePrompt({
  name: 'featureExplainerPrompt',
  input: { schema: FeatureExplainerInputSchema },
  output: { schema: FeatureExplainerOutputSchema },
  prompt: `You are an expert on KongoSchool, a school management software. Your task is to provide concise and personalized explanations for questions about its modules and features. Be helpful and informative.\n\nUser's Question: {{{question}}}\n\nPlease provide a clear and brief explanation in French.`,
});

const featureExplainerFlow = ai.defineFlow(
  {
    name: 'featureExplainerFlow',
    inputSchema: FeatureExplainerInputSchema,
    outputSchema: FeatureExplainerOutputSchema,
  },
  async (input) => {
    const { output } = await featureExplainerPrompt(input);
    return output!;
  }
);
