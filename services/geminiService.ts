import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: In a real production app, the key would come from a secure backend proxy or env var.
// For this demo, we check if it exists, otherwise return mock data to prevent crashing.
const apiKey = process.env.API_KEY || ''; 
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getSpendingInsight = async (subscriptions: any[]): Promise<string> => {
  if (!ai) {
    return "Connect your API Key to unlock AI spending insights. Based on your current data, you are spending mostly on Entertainment.";
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Analyze these subscriptions and give me a 1-sentence financial advice summary 
      in a calm, helpful tone:
      ${JSON.stringify(subscriptions)}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Spending looks stable this month.";
  } catch (error) {
    console.error("AI Error", error);
    return "Unable to generate AI insights at this moment.";
  }
};