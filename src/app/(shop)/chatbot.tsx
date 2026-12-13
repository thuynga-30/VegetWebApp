
import { useState, useRef, useEffect } from "react";
import {
  View,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Screen } from "@/components/ui/Screen";
import { Txt } from "@/components/ui/Txt";
import { colors } from "@/theme";
import { geminiService } from "@/services/geminiService";
import { Link } from "expo-router";
import type { GeminiProduct } from "@/services/geminiService";
type ChatMessage = {
  id: string;
  text: string;
  sender: "user" | "bot";
  ingredients?: string[];
  products?: GeminiProduct[];
};

export default function ChatbotScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      text: "Xin chào! Tôi là trợ lý AI VegetWeb. Bạn muốn tìm hiểu món ăn hoặc nguyên liệu nào?",
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const listRef = useRef<FlatList<ChatMessage>>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages, loading]);


  const handleSend = async () => {
    const message = input.trim();

    if (!message || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {

      const response = await geminiService.chat(message);
      console.log("========== GEMINI RESPONSE ==========");
      console.log("Response:", response);
      console.log("Success:", response?.success);
      console.log("Message:", response?.message);
      console.log("Data:", response?.data);
      console.log("=====================================");
      // Ưu tiên hiển thị thông báo lỗi do backend trả về
      if (!response.success) {
        throw new Error(
          response.message || "Chatbot hiện không thể phản hồi."
        );
      }

      // Chỉ kiểm tra reply khi request thành công
      if (!response.data?.reply) {
        throw new Error("Gemini không trả về nội dung.");
      }

      const botMessage: ChatMessage = {
        id: `${Date.now()}-bot`,
        text: response.data.reply,
        sender: "bot",
        ingredients: response.data.ingredients ?? [],
        products: response.data.products ?? [],
      };

      setMessages((prev) => [...prev, botMessage]);


    } catch (error: unknown) {
      console.log("========== CHATBOT API ERROR ==========");
      console.log("Full error:", error);
      console.log("========================================");

      let errorMessage =
        "Không thể kết nối trợ lý AI. Vui lòng thử lại sau.";

      if (typeof error === "object" && error !== null) {
        const err = error as {
          message?: unknown;
          response?: {
            data?: {
              message?: unknown;
            };
          };
        };

        if (typeof err.response?.data?.message === "string") {
          errorMessage = err.response.data.message;
        } else if (typeof err.message === "string") {
          errorMessage = err.message;
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          text: errorMessage,
          sender: "bot",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };


  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.sender === "user";

    return (
      <View
        style={[
          styles.messageRow,
          isUser ? styles.userRow : styles.botRow,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.botBubble,
          ]}
        >
          <Txt
            style={[
              styles.messageText,
              isUser ? styles.userText : styles.botText,
            ]}
          >
            {item.text}
          </Txt>

          {!isUser && item.ingredients && item.ingredients.length > 0 && (
            <View style={{ marginTop: 12 }}>
              <Txt
                size={14}
                weight="700"
                color={colors.foreground}
                style={{ marginBottom: 6 }}
              >
                Nguyên liệu cần chuẩn bị
              </Txt>

              {item.ingredients.map((ingredient, index) => (
                <Txt
                  key={`${ingredient}-${index}`}
                  size={13}
                  lh={20}
                  color={colors.foreground}
                >
                  • {ingredient}
                </Txt>
              ))}
            </View>
          )}

          {!isUser && item.products && item.products.length > 0 && (
            <View style={{ marginTop: 14 }}>
              <Txt
                size={14}
                weight="700"
                color={colors.foreground}
                style={{ marginBottom: 8 }}
              >
                Sản phẩm có trên VegetWeb
              </Txt>

              {item.products.map((product) => (
                <View
                  key={product.id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderWidth: 1,
                    borderColor: "#DCFCE7",
                    borderRadius: 12,
                    padding: 10,
                    marginBottom: 8,
                  }}
                >
                  <Txt
                    size={14}
                    weight="700"
                    color={colors.foreground}
                  >
                    {product.name}
                  </Txt>

                  <Txt
                    size={14}
                    weight="700"
                    color={colors.primary}
                    style={{ marginTop: 5 }}
                  >
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(product.price)}
                  </Txt>

                  {product.categoryName ? (
                    <Txt size={12} lh={18} muted style={{ marginTop: 4 }}>
                      Danh mục: {product.categoryName}
                    </Txt>
                  ) : null}

                  {product.farmName ? (
                    <Txt size={12} lh={18} muted style={{ marginTop: 2 }}>
                      Nông trại: {product.farmName}
                    </Txt>
                  ) : null}

                  {product.farmAddress ? (
                    <Txt size={12} lh={18} muted style={{ marginTop: 2 }}>
                      Địa chỉ: {product.farmAddress}
                    </Txt>
                  ) : null}

                  <Link
                    href={{
                      pathname: "/(shop)/products/[id]",
                      params: { id: String(product.id) },
                    }}
                    asChild
                  >
                    <Pressable
                      style={{
                        marginTop: 10,
                        backgroundColor: colors.primary,
                        paddingVertical: 9,
                        borderRadius: 8,
                        alignItems: "center",
                      }}
                    >
                      <Txt size={13} weight="700" color={colors.primaryFg}>
                        Xem sản phẩm
                      </Txt>
                    </Pressable>
                  </Link>
                </View>
              ))}
            </View>
          )}

          {!isUser && item.products?.length === 0 && item.ingredients?.length ? (
            <Txt size={12} lh={18} muted style={{ marginTop: 10 }}>
              Hiện chưa tìm thấy sản phẩm phù hợp trong cửa hàng VegetWeb.
            </Txt>
          ) : null}
        </View>
      </View>
    );
  };

  return (
  <Screen scroll={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={styles.header}>
          <View>
            <Txt style={styles.title}>Trợ lý AI VegetWeb</Txt>
            <Txt style={styles.subtitle}>
              Hỏi đáp và gợi ý món ăn
            </Txt>
          </View>
          <View style={styles.status}>
            <View style={styles.statusDot} />
            <Txt style={styles.statusText}>AI Assistant</Txt>
          </View>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messageList}
          keyboardShouldPersistTaps="handled"
        />

        {loading && (
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.primary} />
            <Txt style={styles.loadingText}>
              Gemini đang suy nghĩ...
            </Txt>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Nhập câu hỏi của bạn..."
            placeholderTextColor="#999"
            style={styles.input}
            multiline
            maxLength={2000}
            editable={!loading}
          />

          <Pressable
            onPress={handleSend}
            disabled={!input.trim() || loading}
            style={[
              styles.sendButton,
              (!input.trim() || loading) && styles.disabledButton,
            ]}
          >
            <Txt style={styles.sendText}>Gửi</Txt>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#166534",
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  statusText: {
    fontSize: 11,
    color: "#16A34A",
  },
  messageList: {
    padding: 16,
    gap: 12,
    flexGrow: 1,
  },
  messageRow: {
    width: "100%",
    flexDirection: "row",
  },
  userRow: {
    justifyContent: "flex-end",
  },
  botRow: {
    justifyContent: "flex-start",
  },
  messageBubble: {
    maxWidth: "85%",
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: "#16A34A",
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: "#F0FDF4",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 21,
  },
  userText: {
    color: "#FFFFFF",
  },
  botText: {
    color: "#166534",
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  loadingText: {
    fontSize: 12,
    color: "#6B7280",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 8,
    backgroundColor: "#FFFFFF",
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
  },
  sendButton: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 12,
  },
  disabledButton: {
    opacity: 0.5,
  },
  sendText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
