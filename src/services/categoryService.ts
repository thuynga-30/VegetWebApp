
import api from "@/lib/api";
import type { Category } from "@/types/category";

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const response: unknown = await api.get("/categories");

    // Trường hợp Axios interceptor đã trả về response.data
    if (Array.isArray(response)) {
      return response as Category[];
    }

    // Trường hợp vẫn nhận được AxiosResponse
    if (typeof response === "object" && response !== null) {
      const payload = (response as { data?: unknown }).data;

      if (Array.isArray(payload)) {
        return payload as Category[];
      }

      // Trường hợp API trả về { success, data: [...] }
      if (
        typeof payload === "object" &&
        payload !== null &&
        Array.isArray((payload as { data?: unknown }).data)
      ) {
        return (payload as { data: Category[] }).data;
      }
    }

    console.error("Category API returned invalid data:", response);
    throw new Error("Dữ liệu danh mục không đúng định dạng.");
  },
};
