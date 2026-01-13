import { GoogleGenAI } from "@google/genai";
import { MessageStyle } from "../types";

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBirthdayMessage = async (
  hostName: string,
  guestName: string,
  style: MessageStyle
): Promise<string> => {
  try {
    const prompt = `Escreva uma mensagem de aniversário para ${hostName}. 
    A mensagem é enviada por ${guestName}.
    Estilo da mensagem: ${style}.
    Idioma: Português do Brasil.
    Mantenha a mensagem adequada para um cartão de aniversário público ou livro de visitas.
    Não use hashtags. Máximo de 2 frases.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for simple text
      }
    });

    return response.text?.trim() || "Parabéns! Muitas felicidades.";
  } catch (error) {
    console.error("Erro ao gerar mensagem:", error);
    return "Feliz aniversário! Tudo de bom!";
  }
};