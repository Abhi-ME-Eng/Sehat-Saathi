'use server';

import { symptomChecker } from '@/ai/flows/ai-symptom-checker';

export async function getSymptomAnalysis(symptoms: string) {
  if (symptoms.length < 10) {
    return { success: false, error: 'Please provide a more detailed description of your symptoms.' };
  }
  
  try {
    const result = await symptomChecker({
      symptomsDescription: symptoms,
    });
    return { success: true, analysis: result.preliminaryAnalysis };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get analysis. Please try again.' };
  }
}
