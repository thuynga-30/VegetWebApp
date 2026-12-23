
import api from "@/lib/api";

export interface GeminiProduct {
  id: number;
  name: string;
  description: string | null;
  price: number;
  categoryName: string | null;
  farmName: string | null;
  farmAddress: string | null;
}

export interface GeminiChatResponse {
  success: boolean;
  message: string;
  data: {
    reply: string;
    ingredients: string[];
    products: GeminiProduct[];
  };
}

export const geminiService = {
  chat: async (message: string): Promise<GeminiChatResponse> => {
    try {
      const response = await api.post<
        GeminiChatResponse,
        GeminiChatResponse,
        { message: string }
      >("/gemini/chat", {
        message},  { timeout: 1200000 }
      );

      return response;
    } catch (error: any) {
      const errorMessage =
        error?.message ||
        "Không thể kết nối chatbot. Vui lòng thử lại sau.";

      throw new Error(errorMessage);
    }
  },
};
