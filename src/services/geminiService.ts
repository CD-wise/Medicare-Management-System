import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function analyzeTestResults(testName: string, value: string, unit: string, referenceRange: string) {
  if (!process.env.GEMINI_API_KEY) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this medical laboratory result:
      Test: ${testName}
      Value: ${value} ${unit}
      Reference Range: ${referenceRange}

      Provide a concise summary:
      1. Clinical significance of this result.
      2. Potential urgency (Normal, Warning, Critical).
      3. Suggested next steps for the physician.`,
      config: {
        systemInstruction: "You are an AI Lab Assistant helping physicians interpret laboratory results. Be clinical, concise, and accurate.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            significance: { type: Type.STRING },
            urgency: { type: Type.STRING, enum: ['Normal', 'Warning', 'Critical'] },
            nextSteps: { type: Type.STRING }
          },
          required: ['significance', 'urgency', 'nextSteps']
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
}
