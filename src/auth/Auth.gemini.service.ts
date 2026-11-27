import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private readonly models = [
    process.env.GEMINI_MODEL ?? "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite",
  ];

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY; 

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY no está definida en el archivo .env');
    }

    this.genAI = new GoogleGenerativeAI(apiKey);
  }
  
  async generateResponse(prompt: string): Promise<string> {
    for (const name of this.models) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const model = this.genAI.getGenerativeModel({ model: name });
          const result = await model.generateContent(prompt);
          return result.response.text();
        } catch (error: any) {
          console.error(`Gemini ${name} (intento ${attempt + 1}):`, error?.status, error?.message);
          if (error?.status === 429) break;   // quota agotada: siguiente modelo
          if (error?.status !== 503) throw new Error('No se pudo obtener una respuesta de Gemini.');
          await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
        }
      }
    }
    throw new Error('Gemini está saturado, intenta de nuevo en unos minutos.');
  }
}

