import { GoogleGenAI, Modality } from "@google/genai";
import { decode, decodeAudioData } from "./audioUtils";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

// Modified to prioritize speed using native browser API
export const generateSpeech = async (text: string): Promise<void> => {
  // Cancel any ongoing speech to ensure the new command is heard immediately
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Optimize for clarity and speed
  utterance.rate = 1.0; 
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  // Use a reliable English voice if available
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(voice => voice.name.includes('Google US English') || voice.name.includes('Samantha'));
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  window.speechSynthesis.speak(utterance);
};

export const generatePoliteMessage = async (trigger: string, userName: string): Promise<string> => {
    if (!apiKey) {
        return `${userName} needs ${trigger}.`;
    }
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate a short, polite, first-person sentence for a paralysis patient named ${userName} asking for "${trigger}". Keep it under 15 words.`,
        });
        return response.text || `${userName} is asking for ${trigger}.`;
    } catch (e) {
        console.error("Gemini Text Gen Error", e);
        return `I need ${trigger} please.`;
    }
}