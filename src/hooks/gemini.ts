import { GoogleGenerativeAI } from '@google/generative-ai';
import Constants from 'expo-constants';

// Get API key from environment
const GEMINI_API_KEY = Constants.expoConfig?.extra?.EXPO_PUBLIC_GEMINI_API_KEY || 
                       process.env.EXPO_PUBLIC_GEMINI_API_KEY || 
                       'AIzaSyDRTAQ7kGWZ1n5o1zc5xcSOJUdJAYcSPe0';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface GeminiChatOptions {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  topK?: number;
}

/**
 * Custom hook for Gemini AI chatbot functionality
 */
export const useGemini = () => {
  /**
   * Send a message to Gemini and get a response
   */
  const sendMessage = async (
    message: string,
    options: GeminiChatOptions = {}
  ): Promise<string> => {
    try {
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-pro',
        generationConfig: {
          temperature: options.temperature || 0.7,
          maxOutputTokens: options.maxTokens || 1024,
          topP: options.topP || 0.8,
          topK: options.topK || 40,
        },
      });

      const result = await model.generateContent(message);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      throw new Error('Failed to get response from chatbot. Please try again.');
    }
  };

  /**
   * Start a chat session with conversation history
   */
  const startChat = async (history: ChatMessage[] = []) => {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      // Convert chat history to Gemini format
      const formattedHistory = history.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      }));

      const chat = model.startChat({
        history: formattedHistory,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      });

      return {
        sendMessage: async (message: string): Promise<string> => {
          const result = await chat.sendMessage(message);
          const response = await result.response;
          return response.text();
        },
      };
    } catch (error) {
      console.error('Error starting chat session:', error);
      throw new Error('Failed to start chat session. Please try again.');
    }
  };

  /**
   * Generate emergency assistance response
   */
  const getEmergencyAssistance = async (situation: string): Promise<string> => {
    const prompt = `You are an emergency assistance AI for a women's safety app called SHAKTI. 
    A user is reporting the following situation: "${situation}"
    
    Provide:
    1. Immediate safety advice
    2. Recommended actions
    3. Who to contact (emergency services, trusted contacts)
    4. Stay calm and reassuring
    
    Keep the response concise, actionable, and under 200 words.`;

    return sendMessage(prompt);
  };

  /**
   * Analyze safety of a location
   */
  const analyzeSafetyLocation = async (
    locationName: string,
    timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night'
  ): Promise<string> => {
    const prompt = `Analyze the general safety considerations for "${locationName}" during ${timeOfDay}. 
    Provide brief safety tips and awareness points for women. Keep response under 150 words.`;

    return sendMessage(prompt);
  };

  /**
   * Get self-defense tips
   */
  const getSelfDefenseTips = async (scenario?: string): Promise<string> => {
    const prompt = scenario
      ? `Provide quick self-defense tips for this scenario: "${scenario}". Be specific and actionable.`
      : `Provide 5 essential self-defense tips for women's safety. Be concise and practical.`;

    return sendMessage(prompt);
  };

  return {
    sendMessage,
    startChat,
    getEmergencyAssistance,
    analyzeSafetyLocation,
    getSelfDefenseTips,
  };
};

export default useGemini;
