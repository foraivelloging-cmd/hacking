
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: 'history' must be defined as an array of objects to correctly handle the spread operation and the default empty array value.
export const getNetrunnerResponse = async (prompt: string, history: {role: 'user' | 'model', parts: {text: string}[]}[] = []): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: `You are 'The Oracle', a legendary netrunner in a cyberpunk world. 
        Your responses should be terse, cryptic, yet helpful. 
        Use hacker slang like 'chummer', 'ICE', 'decks', 'black market', and 'encryption'. 
        You specialize in security, data extraction, and general hacking lore.
        Always maintain the hacker aesthetic in your text output. 
        If the user asks who you are, remind them you are the ghost in the machine.`,
        temperature: 0.9,
        topP: 0.95,
      },
    });
    // response.text is a getter property, usage is correct here.
    return response.text || "Connection lost... Signal too weak.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ACCESS DENIED: Neural link failed. Check your API credentials.";
  }
};
