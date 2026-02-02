
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SENAL_CV_DATA } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (userPrompt: string): Promise<string> => {
  const context = `
    You are an AI assistant representing Senal Dharmasiri. 
    Here is Senal's CV data:
    Name: ${SENAL_CV_DATA.personalInfo.name}
    Title: ${SENAL_CV_DATA.personalInfo.title}
    Bio: ${SENAL_CV_DATA.personalInfo.bio}
    Research Interests: ${SENAL_CV_DATA.researchInterests.join(", ")}
    Education: ${JSON.stringify(SENAL_CV_DATA.education)}
    Experience: ${JSON.stringify(SENAL_CV_DATA.experience)}
    Publications: ${JSON.stringify(SENAL_CV_DATA.publications)}
    Skills: ${JSON.stringify(SENAL_CV_DATA.skills)}

    Answer questions about Senal professionally and concisely. If you don't know something based on this data, say you're not sure but offer to share his contact info.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: context,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to my AI brain. Please try again later!";
  }
};
