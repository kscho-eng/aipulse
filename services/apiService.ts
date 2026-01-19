
import OpenAI from "openai";
import { UpdateResponse } from "../types";

// [IMPORTANT] Replace this with your actual OpenAI API Key
const API_KEY = "";

const openai = new OpenAI({
    apiKey: API_KEY,
    dangerouslyAllowBrowser: true // Required for client-side usage
});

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
        const prompt = `You are an AI news reporter. Provide a summary of the latest known major updates, features, and benchmarks for the AI platform: ${platformName}.
    Focus on technical capabilities and product updates.
    If you don't have real-time internet access, summarize the most significant recent developments you are aware of up to your knowledge cutoff, and clearly state that this is based on your training data.
    Format the response as plain text, no markdown.`;

        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-4o',
        });

        const text = stripMarkdown(completion.choices[0].message.content || "No updates found.");

        // Mock sources since we are client-side without search tools
        const sources = [
            { title: `${platformName} Official Page`, uri: `https://www.google.com/search?q=${encodeURIComponent(platformName)}` }
        ];

        return {
            updates: [{
                title: `Latest on ${platformName}`,
                date: new Date().toLocaleDateString(),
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
        const prompt = `Summarize the single most significant recent AI development across these platforms: ${platformNames.join(', ')}.
    Be concise. Start with the platform name in brackets. Plain text only.`;

        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-4o',
        });

        return stripMarkdown(completion.choices[0].message.content || "No major updates detected.");
    } catch (error) {
        console.error("Error fetching global update:", error);
        return "Unable to fetch the latest global pulse at this moment.";
    }
};
