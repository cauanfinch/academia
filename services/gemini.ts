
import { GoogleGenAI, Type } from "@google/genai";
import { EquipmentScanResult, HistoryEntry, UserStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function identifyEquipment(base64Image: string): Promise<EquipmentScanResult & {videoUrl: string, imageUrl: string}> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: 'Identifique este equipamento de academia. Forneça nome, músculos, execução, erros comuns e uma dica pro. Também sugira um termo de busca para vídeo de execução no YouTube. Retorne JSON.' },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          muscles: { type: Type.ARRAY, items: { type: Type.STRING } },
          execution: { type: Type.STRING },
          commonErrors: { type: Type.ARRAY, items: { type: Type.STRING } },
          tips: { type: Type.STRING },
          videoSearchTerm: { type: Type.STRING }
        },
      },
    },
  });

  const data = JSON.parse(response.text || "{}");
  return {
    ...data,
    videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(data.videoSearchTerm || data.name)}`,
    imageUrl: `https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400` // Placeholder de alta qualidade
  };
}

export async function analyzePerformance(history: HistoryEntry[]): Promise<string> {
  const historyText = history.map(h => `${h.date}: ${h.workoutName} (${h.duration})`).join(', ');
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Com base neste histórico de treinos: ${historyText}. Forneça uma análise de performance curta (2 frases) em português, destacando pontos de fadiga ou evolução de volume.`,
  });
  return response.text || "Continue mantendo a consistência para ver resultados sólidos.";
}

export async function getHealthTip(goal: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Dê uma dica curta e motivadora em português para o objetivo de ${goal}.`,
  });
  return response.text || "Foco no processo!";
}
