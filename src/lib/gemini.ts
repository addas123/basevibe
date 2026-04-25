import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateNFTLore(index: number) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, evocative 2-sentence description for a cosmic NFT named "BaseVibe Sentinel #${index}". Theme: ethereal energy, Base network, future of finance.`,
    });
    return response.text?.trim() || "A mysterious artifact of the Base cosmic ecosystem.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A high-frequency cosmic consciousness manifested on the Base network.";
  }
}
