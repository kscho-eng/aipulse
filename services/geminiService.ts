
import { GoogleGenAI } from "@google/genai";
import { UpdateResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const stripMarkdown = (text: string): string => {
  return text
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/__/g, '')
    .replace(/_/g, '')
    .replace(/#/g, '')
    .replace(/`/g, '')
    .trim();
};

export const fetchLatestUpdates = async (platformName: string): Promise<UpdateResponse> => {
  try {
    const prompt = `Search for the absolute latest (2024-2025) news, official feature releases, model benchmarks, and product updates for the AI platform: ${platformName}. 
    Focus on technical capabilities, new model versions, and major industry announcements.
    Provide a detailed summary of what is currently happening on the platform.
    IMPORTANT: Provide the response in plain text ONLY. Do NOT use markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    let text = response.text || "Searching for the latest AI pulse...";
    text = stripMarkdown(text);

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      }));

    return {
      updates: [{
          title: `Current Pulse: ${platformName}`,
          date: 'Real-time Feed',
          summary: text
      }],
      sources: sources
    };
  } catch (error) {
    console.error("Error fetching AI updates:", error);
    throw error;
  }
};

export const fetchGlobalLatestUpdate = async (platformNames: string[]): Promise<string> => {
  try {
    const prompt = `Find the absolute single most recent and significant update (feature release, model launch, or major news) across these AI platforms: ${platformNames.join(', ')}. 
    Focus strictly on the last 24 hours. If no major update exists in the last 24 hours, provide the most recent significant update available from any of these platforms.
    Be concise. Start with the platform name in brackets, e.g., "[ChatGPT] ...". 
    Provide ONLY the update summary text. No markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    return stripMarkdown(response.text || "No major updates detected in the last hour.");
  } catch (error) {
    console.error("Error fetching global update:", error);
    return "Unable to fetch the latest global pulse at this moment.";
  }
};
