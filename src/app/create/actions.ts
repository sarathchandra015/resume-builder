'use server';

import { getResumeFeedback } from '@/ai/flows/ai-resume-feedback';
import type { ResumeFeedbackInput, ResumeFeedbackOutput } from '@/ai/flows/ai-resume-feedback';

export async function getResumeFeedbackAction(input: ResumeFeedbackInput): Promise<ResumeFeedbackOutput> {
  try {
    const feedback = await getResumeFeedback(input);
    return feedback;
  } catch (error) {
    console.error("Error getting AI feedback:", error);
    return {
      feedback: "Sorry, we couldn't get AI feedback at this time. Please try again later."
    };
  }
}
