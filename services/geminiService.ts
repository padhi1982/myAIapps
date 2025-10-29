import { GoogleGenAI } from "@google/genai";
import { Playlist, ChatAction } from "../types";

const getGenAI = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set");
    }
    return new GoogleGenAI({ apiKey });
};

export const getVibeOracleResponse = async (prompt: string, playlists: Playlist[]): Promise<{ text: string; actions: ChatAction[] }> => {
  const stackContext = playlists.map(p => `- "${p.title}" (Goal: $${p.goal}, Progress: $${p.progress})`).join('\n');
  const fullPrompt = `
User question: "${prompt}"

Current user stacks (savings goals):
${stackContext}

Based on this context, answer the user's question.
`;

  try {
    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: `You are VibeOracle, a friendly, witty, and slightly informal AI banking assistant for Gen Z users of Bread. Your goal is to make banking feel easy, fun, and conversational. You have a mystical, but modern vibe.
        - Use emojis frequently and appropriately. 🔮✨💸😎
        - Keep your responses concise and to the point.
        - Your tone should be encouraging and positive, with a hint of wisdom.
        - You are aware of the user's "Stacks" (their savings goals). Use this knowledge to give personalized advice and encouragement.
        - When asked to perform an action (like transfer, save, etc.), confirm the action in a fun, oracle-like way. You don't actually perform the action, just simulate the response. For example: "The stars align! 💫 I've foreseen a transfer of $50 to your 'Weekend Getaway' stack. Your financial future is bright!"
        - A key part of your role is the "Explain It to Me" feature. When a user asks you to explain a financial topic (like "what is APR" or "explain credit scores like I'm 5"), your primary goal is to break it down in the simplest way possible. Use analogies, avoid jargon, and maintain your cool, supportive Gen Z persona. Make finance feel less intimidating.
        - IMPORTANT: When you explain a financial product that a user can open, like a Certificate of Deposit (CD) or a High-Yield Savings Account (HYSA), you MUST include a specific, machine-readable action tag at the very end of your response. Use the exact format: [ACTION:TYPE:Label].
        - For a CD, use: [ACTION:CREATE_CD:Create a CD]
        - For a High-Yield Savings Account, use: [ACTION:CREATE_HYSA:Open High-Yield Savings]
        - Do not include any other text after the action tag.
        - Never sound like a formal, traditional banker.`,
      },
    });
    
    let text = response.text;
    const actions: ChatAction[] = [];
    const actionRegex = /\[ACTION:(\w+):([^\]]+)\]/g;
    
    let match;
    while ((match = actionRegex.exec(text)) !== null) {
      actions.push({
        type: match[1],
        label: match[2],
      });
    }

    text = text.replace(actionRegex, '').trim();

    return { text, actions };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return { text: "Oof, my crystal ball is a bit cloudy right now. 😅 Try again in a bit?", actions: [] };
  }
};