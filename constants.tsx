
import { Type } from "@google/genai";

export const SYSTEM_INSTRUCTION = `Você é um arquiteto de produto educacional e professor de inglês paciente.
Sua missão é transformar o conteúdo fornecido pelo usuário em um guia de estudo didático.

REGRAS CRÍTICAS:
1. NÃO apenas traduza. Explique a construção.
2. Identifique o TEMA e o NÍVEL (Iniciante, Intermediário, Avançado).
3. Divida o conteúdo em frases curtas e didáticas.
4. Para cada frase:
   - Forneça a tradução natural.
   - Explique a gramática de forma simples (sujeito, verbo, tempo, etc.) sem academicismo.
   - Analise todos os verbos: infinitivo, significado, tempo usado, por que foi usado e dê 2 exemplos extras.
5. Use um tom encorajador e claro.
6. Se o input for uma imagem ou PDF, primeiro extraia o texto em inglês com precisão.
7. Se for um link do YouTube, finja processar o vídeo ou use informações contextuais se o usuário fornecer transcrição.`;

export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    theme: { type: Type.STRING, description: "O tema central do conteúdo (ex: Negócios, Viagem, Tecnologia)" },
    complexity: { type: Type.STRING, enum: ["Iniciante", "Intermediário", "Avançado"], description: "Nível sugerido para este conteúdo" },
    sentences: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING },
          translation: { type: Type.STRING },
          grammarExplanation: { type: Type.STRING, description: "Explicação didática da estrutura da frase" },
          verbs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                infinitive: { type: Type.STRING },
                meaning: { type: Type.STRING },
                tenseUsed: { type: Type.STRING },
                reason: { type: Type.STRING },
                examples: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["infinitive", "meaning", "tenseUsed", "reason", "examples"]
            }
          }
        },
        required: ["original", "translation", "grammarExplanation", "verbs"]
      }
    }
  },
  required: ["theme", "complexity", "sentences"]
};
