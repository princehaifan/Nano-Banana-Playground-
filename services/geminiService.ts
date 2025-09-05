
import { GoogleGenAI, Modality } from "@google/genai";
import type { EditedImageResult } from '../types';

const getMimeType = (dataUrl: string): string | null => {
  const matches = dataUrl.match(/^data:(.+);base64,/);
  return matches ? matches[1] : null;
};

export const editImage = async (
  base64ImageData: string,
  prompt: string
): Promise<EditedImageResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const mimeType = getMimeType(base64ImageData);
  if (!mimeType) {
    throw new Error("Invalid image data URL: Could not determine MIME type.");
  }

  const imageData = base64ImageData.split(',')[1];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let newImageBase64: string | null = null;
    let text: string | null = null;
    
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const b64 = part.inlineData.data;
                const mime = part.inlineData.mimeType;
                newImageBase64 = `data:${mime};base64,${b64}`;
            } else if (part.text) {
                text = part.text;
            }
        }
    }
    
    return { newImageBase64, text };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to edit image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};