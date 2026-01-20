
import { GoogleGenAI } from "@google/genai";
import { StreamEvent, EventType } from "../types.ts";

export const generateAIReaction = async (event: StreamEvent): Promise<string> => {
  try {
    // Fixed: Initializing GoogleGenAI with apiKey strictly from process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    let prompt = "";
    if (event.type === EventType.GIFT) {
      prompt = `A viewer named ${event.username} just sent a ${event.data?.giftName} (Value: ${event.data?.giftValue} points). Give a high-energy, funny, and appreciative 1-sentence reaction as an enthusiastic stream commentator.`;
    } else if (event.type === EventType.FOLLOW) {
      prompt = `A viewer named ${event.username} just followed the stream. Give a cool, 1-sentence welcome message in the style of a hype-man.`;
    } else {
      prompt = `Give a quick 1-sentence hype message for a generic stream event from ${event.username}.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.9,
        topP: 0.95,
        maxOutputTokens: 100,
      }
    });

    return response.text?.trim() || "Let's gooooo!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Amazing support! Thank you!";
  }
};
