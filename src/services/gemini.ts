import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  muscleMassEstimate: string;
  bodyFatPercentage: string;
  recommendations: string[];
  confidenceScore: number;
}

export async function analyzeMuscleMass(imageBuffer: string, mimeType: string): Promise<AnalysisResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBuffer.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: `Analyze this person's physique from the image. 
            Provide an estimate of:
            1. Muscle Mass (e.g., "High", "Moderate", "Athletic")
            2. Body Fat Percentage estimate range.
            3. 3-4 specific fitness recommendations based on their current build.
            4. A confidence score from 0 to 100.
            
            Return the result in JSON format with the following structure:
            {
              "muscleMassEstimate": "string",
              "bodyFatPercentage": "string",
              "recommendations": ["string", "string", "string"],
              "confidenceScore": number
            }`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Analysis error:", error);
    throw error;
  }
}
