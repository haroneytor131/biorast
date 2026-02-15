import { GoogleGenAI, Type } from "@google/genai";
import { PlantData } from "../types";

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

/**
 * Identifies a plant from a base64 image string.
 */
export const identifyPlant = async (base64Image: string): Promise<PlantData> => {
  try {
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, or we could detect
              data: cleanBase64,
            },
          },
          {
            text: "Identify this plant. Provide the common name, scientific name, a brief description, detailed care instructions (water, light, soil, temperature, fertilizer), and a fun fact.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            description: { type: Type.STRING },
            care: {
              type: Type.OBJECT,
              properties: {
                water: { type: Type.STRING },
                light: { type: Type.STRING },
                soil: { type: Type.STRING },
                temperature: { type: Type.STRING },
                fertilizer: { type: Type.STRING },
              },
              required: ["water", "light", "soil", "temperature", "fertilizer"],
            },
            funFact: { type: Type.STRING },
          },
          required: ["name", "scientificName", "description", "care", "funFact"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as PlantData;
    } else {
      throw new Error("No data returned from Gemini.");
    }
  } catch (error) {
    console.error("Error identifying plant:", error);
    throw error;
  }
};

/**
 * Sends a chat message to the model, optionally including context about the currently viewed plant.
 */
export const sendChatMessage = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string,
  currentPlantContext?: PlantData
): Promise<string> => {
  try {
    // We construct a new chat session for each turn to keep it stateless in this service wrapper,
    // or we could manage a persistent Chat object in the component. 
    // Given the simple nature, let's just use generateContent with the full history for simplicity 
    // or instantiate a chat if we want to use the helper. 
    // Let's use the Chat helper for better context handling.

    let systemInstruction = "You are a helpful, expert gardening assistant named Botanica.";
    
    if (currentPlantContext) {
      systemInstruction += ` The user is currently looking at a plant identified as ${currentPlantContext.name} (${currentPlantContext.scientificName}). Use this context if the user refers to "it" or "this plant".`;
    }

    const chat = ai.chats.create({
      model: "gemini-3-pro-preview",
      config: {
        systemInstruction: systemInstruction,
      },
      history: history,
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Error sending chat message:", error);
    throw error;
  }
};
