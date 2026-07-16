import api from "../lib/axios";

/**
 * Chat endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchConversations() {
  const { data } = await api.get("/chat/conversations");
  // Expected shape: [{ id, title, updatedAt }]
  return data;
}

export async function fetchMessages(conversationId) {
  const { data } = await api.get(`/chat/conversations/${conversationId}/messages`);
  // Expected shape: [{ id, role: "user" | "assistant", content, timestamp }]
  return data;
}

export async function createConversation(firstMessage) {
  const { data } = await api.post("/chat/conversations", { firstMessage });
  // Expected shape: { id, title, updatedAt }
  return data;
}

export async function sendMessage(conversationId, content) {
  const { data } = await api.post(
    `/chat/conversations/${conversationId}/messages`,
    { content }
  );
  // Expected shape: { userMessage, aiMessage }
  return data;
}

export async function deleteConversation(conversationId) {
  const { data } = await api.delete(`/chat/conversations/${conversationId}`);
  return data;
}
