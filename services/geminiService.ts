
import { GoogleGenAI } from "@google/genai";
import { LibraryItem, ChatMessage } from "../types";

// Fallback logic to prevent crash if key is missing during initialization
const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Neural Link Failed: API_KEY is missing from environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Provides a concise AI summary for a library item using gemini-3-flash-preview.
export const summarizeItem = async (item: LibraryItem): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Neural link disconnected. Check API_KEY.";

  const prompt = `You are a futuristic terminal AI. Provide a concise data summary (max 3 sentences) for a ${item.type} archive named "${item.name}". 
  The metadata description is: "${item.description}". 
  Tone: Technical, sharp, and helpful. Use words like 'Neural', 'Vault', 'Archive', 'Blueprints'.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Data corruption: Empty summary.";
  } catch (error) {
    console.error("Neural Error:", error);
    return "Neural connection failed. Data summary unavailable.";
  }
};

/**
 * Handles conversational queries about a library item.
 * Uses the Gemini Chat API to maintain message history and system context.
 */
export const chatAboutItem = async (item: LibraryItem, history: ChatMessage[], userMessage: string): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Neural link offline.";

  try {
    // Initialize a chat session with the existing message history.
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are the VAULT AI assistant. 
        Context: Document "${item.name}" (Description: ${item.description}).
        Instructions: Be technical, supportive, and concise. Stay in character as a high-tech terminal AI.`,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "Transmission interrupted.";
  } catch (error) {
    console.error("Nexus Error:", error);
    return "Signal interference detected. Unable to process neural query.";
  }
};
