
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Helps users refine their lost item descriptions
   */
  async enhanceDescription(itemName: string, initialDesc: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I lost a ${itemName}. My rough description is: "${initialDesc}". 
        Help me write a more professional and helpful "Lost Item" description that includes potential identifying features to look for. Keep it concise (under 50 words).`,
      });
      return response.text?.trim() || initialDesc;
    } catch (error) {
      console.error("AI enhancement failed:", error);
      return initialDesc;
    }
  },

  /**
   * Checks if a found item response might be a match for the lost item
   */
  async checkMatch(lostItemDesc: string, foundItemDesc: string): Promise<{ matchScore: number; reasoning: string }> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Compare these two item descriptions:
        Lost Item: ${lostItemDesc}
        Found Item: ${foundItemDesc}
        
        Is it likely the same item? Provide a match score from 0 to 100 and a brief reason.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchScore: { type: Type.NUMBER },
              reasoning: { type: Type.STRING }
            },
            required: ["matchScore", "reasoning"]
          }
        }
      });
      const data = JSON.parse(response.text);
      return data;
    } catch (error) {
      console.error("AI matching failed:", error);
      return { matchScore: 0, reasoning: "Could not analyze match." };
    }
  }
};
