
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from "../constants";
import { StudyPlan } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async processContent(
    content: string | { data: string; mimeType: string },
    isImage: boolean = false
  ): Promise<StudyPlan> {
    const model = isImage ? 'gemini-2.5-flash-image' : 'gemini-3-flash-preview';
    
    const parts: any[] = [];
    if (typeof content === 'string') {
      parts.push({ text: `Analise este conteúdo em inglês e crie o plano de estudo: \n\n${content}` });
    } else {
      parts.push({
        inlineData: {
          data: content.data,
          mimeType: content.mimeType
        }
      });
      parts.push({ text: "Extraia o texto em inglês desta imagem/documento e crie o plano de estudo detalhado." });
    }

    try {
      const response = await this.ai.models.generateContent({
        model: model,
        contents: { parts },
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA as any,
          temperature: 0.2
        },
      });

      const text = response.text;
      if (!text) throw new Error("Resposta vazia da IA");
      return JSON.parse(text) as StudyPlan;
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
