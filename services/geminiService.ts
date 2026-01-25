
import { GoogleGenAI, Type } from "@google/genai";
import { LibraryItem } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const summarizeItem = async (item: LibraryItem): Promise<string> => {
  const ai = getAI();
  const prompt = `You are a helpful family assistant. Please provide a warm and concise summary (max 3 sentences) for a ${item.type} named "${item.name}". 
  The description provided is: "${item.description}". 
  If it's a family document, keep the tone friendly and helpful.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate summary at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI Summary is unavailable.";
  }
};

export const chatAboutItem = async (item: LibraryItem, history: {role: 'user' | 'model', text: string}[], userMessage: string): Promise<string> => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are an expert family assistant. You are helping a family discuss a ${item.type} in their library titled "${item.name}". 
      Description: ${item.description}. 
      Be supportive, helpful, and concise in your answers.`,
    },
  });

  try {
    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting to my brain right now!";
  }
};
