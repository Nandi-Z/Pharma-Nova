
import { GoogleGenAI, Type } from "@google/genai";
import { SymptomAnalysis } from "./types";

const API_KEY = process.env.API_KEY || '';

export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: API_KEY });
};

export const analyzeSymptoms = async (symptoms: string): Promise<SymptomAnalysis> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these symptoms: ${symptoms}`,
    config: {
      systemInstruction: "You are a medical assistant prototype. Provide potential conditions, severity, and recommendations in JSON format. Always include a disclaimer that you are an AI and not a doctor.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          potentialConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          severity: { type: Type.STRING, description: "Low, Moderate, High, or Emergency" },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          disclaimer: { type: Type.STRING }
        },
        required: ["potentialConditions", "severity", "recommendations", "disclaimer"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const analyzeMedicalImage = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: prompt || "Identify what this medical image shows and provide a brief analysis. Include a medical disclaimer." }
      ]
    }
  });

  let analysis = '';
  for (const part of response.candidates?.[0]?.content.parts || []) {
    if (part.text) analysis += part.text;
  }
  return analysis;
};
