import { GoogleGenAI } from "@google/genai";

// Helper to safely get the AI instance
const getAIClient = () => {
  // @ts-ignore
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API Key is missing. AI features will use fallback text.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

const REALITY_CHECK_PROMPT = `
You are a calm, wise, and reassuring friend. The user is anxious and feeling the urge to "doomscroll" or check the news for disasters.
Your goal is to provide a "Reality Anchor".
Summarize the state of the world in a way that emphasizes stability, continuity, and human resilience.
Do not mention specific wars, politics, or disasters.
Focus on the bigger picture: the sun rose today, people are helping each other, science is advancing, and nature is persistent.
Keep it under 3 sentences. Be gentle and grounding.
`;

const POSITIVE_STORY_PROMPT = `
Tell me a short, specific, true, and uplifting story from recent history or science (last few years).
It could be about an animal species recovering, a medical breakthrough, or a community act of kindness.
Keep it under 80 words. Make it sound like a fascinating "did you know?" fact that restores faith in the world.
`;

export const getRealityCheck = async (): Promise<string> => {
  try {
    const ai = getAIClient();
    // If we can't connect to AI, return a safe default message immediately
    if (!ai) return "The world is turning, the sun is shining, and you are safe in this moment.";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: REALITY_CHECK_PROMPT,
    });
    return response.text || "The world is turning, the sun is shining, and you are safe in this moment.";
  } catch (error) {
    console.error("Gemini Reality Check Error:", error);
    // Fallback message if the AI fails
    return "The world is big and complex, but right now, in this moment, there is peace to be found.";
  }
};

export const getPositiveStory = async (): Promise<string> => {
  try {
    const ai = getAIClient();
    // If we can't connect to AI, return a safe default message immediately
    if (!ai) return "Did you know? Honeybees can recognize human faces. Nature is full of small wonders connecting us all.";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: POSITIVE_STORY_PROMPT,
    });
    return response.text || "Did you know? Honeybees can recognize human faces. Nature is full of small wonders connecting us all.";
  } catch (error) {
    console.error("Gemini Positive Story Error:", error);
    // Fallback message if the AI fails
    return "Scientists recently discovered a new species of orchid in the rainforests of Ecuador, showing nature still has secrets to share.";
  }
};
