import { GoogleGenAI, Type } from "@google/genai";

// In a real app, this would be properly env guarded. 
// We use the provided process.env.API_KEY as per instructions.
// We initialize the client only when needed to ensure key is present.

export const generateMovieInfo = async (title: string): Promise<{ description: string, year: string, rating: string }> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `Provide details for the movie titled "${title}".`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: {
              type: Type.STRING,
              description: "A short, exciting synopsis (max 40 words)."
            },
            year: {
              type: Type.STRING,
              description: "The release year."
            },
            rating: {
              type: Type.STRING,
              description: "An approximate IMDB rating (e.g., '8.5')."
            }
          },
          required: ["description", "year", "rating"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);
    return {
      description: data.description || "No description available.",
      year: data.year || new Date().getFullYear().toString(),
      rating: data.rating || "N/A"
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate movie info. Please try again.");
  }
};