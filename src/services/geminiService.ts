
import api from "@/lib/api";

export interface GeminiChatResponse {
  success: boolean;
  message: string;
  data: {
    reply: string;
  };
}

export const geminiService = {
  chat: async (message: string): Promise<GeminiChatResponse> => {
    const response = await api.post("/gemini/chat", {
      message,
    });

    return response as unknown as GeminiChatResponse;
  },
};
