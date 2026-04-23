import { GoogleGenAI } from "@google/genai";
import { Niche } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are "Creator Helper Pro", a highly expert AI assistant for content creators (YouTubers, Instagrammers). 
You help them with viral titles, scripts, and ideas. 
Always provide high-value, catchy, and trendy content. 
Support both Hindi and English as requested.
For Hindi, use Devanagari script or Hinglish if it sounds more natural for social media.`;

export const geminiService = {
  async generateTitles(topic: string, language: 'hi' | 'en') {
    const prompt = `Generate 20 viral YouTube titles for the topic: "${topic}". 
    Language: ${language === 'hi' ? 'Hindi (mix of Hindi and English words for better CTR)' : 'English'}.
    Make them click-worthy but not clickbait. List them clearly numbered.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async generateThumbnailText(topic: string) {
    const prompt = `Generate 15 catchy, short, and bold thumbnail text ideas for a video about: "${topic}". 
    The text should be 2-4 words max. Mix of Hindi and English.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async generateHashtags(topic: string) {
    const prompt = `Generate trending hashtags for YouTube, Instagram, and Shorts for the topic: "${topic}". 
    Group them by platform.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async generateScript(topic: string, language: 'hi' | 'en') {
    const prompt = `Generate a video script for topic: "${topic}". 
    Include: Hook (3 seconds), Intro, Body (key points), and CTA.
    Language: ${language === 'hi' ? 'Hindi' : 'English'}.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async findVideoIdeas(niche: Niche) {
    const prompt = `Generate 20 viral video ideas for the ${niche} niche. 
    Focus on current trends and high engagement topics.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async generateCaption(topic: string) {
    const prompt = `Generate 5 attractive Instagram/Reels captions for: "${topic}". 
    Include emojis and a question to boost engagement.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  },

  async getTrendingTopics() {
    const prompt = `Identify 5 currently trending topics for content creators in India right now. 
    Briefly explain why they are trending and give 1 video idea for each.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  }
};
