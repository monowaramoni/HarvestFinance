
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialAdvice = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a professional, concise financial insight or tip about ${topic}. The tone should be authoritative yet encouraging, suitable for a high-end finance company named Harvest Finance. Limit to 3 paragraphs.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text || "Our advisors are currently reviewing the latest market trends. Please check back soon.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Expert insights are temporarily unavailable. Please contact our support team for immediate assistance.";
  }
};
