
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSupportResponse = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "You are 'BharatCab Sahayak', an AI assistant for a taxi app in India. Help users with booking issues, driver complaints, or general questions. Keep responses polite and helpful. Use a mix of English and common Hindi terms (Hinglish) where appropriate for a friendly touch."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my brain. Please try again or call our 24/7 helpline.";
  }
};

export const estimateSmartFare = async (origin: string, destination: string, type: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Estimate the taxi fare from ${origin} to ${destination} for a ${type} ride in a major Indian city. Give me a range and some reasons for surge (weather, traffic). Return as text.`,
      config: {
        temperature: 0.7
      }
    });
    return response.text;
  } catch (error) {
    return "Estimation unavailable. Check live map for current rates.";
  }
};
