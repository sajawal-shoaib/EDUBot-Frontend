import { useEffect, useState, useCallback } from "react";

import ChatSidebar from "../components/chat/chat-sidebar";
import ChatWindow from "../components/chat/chat-window";
import {
  fetchConversations,
  fetchMessages,
  createConversation,
  sendMessage,
  deleteConversation,
} from "../services/chat.service";
import { generateId } from "../utils/helpers";

function Chat() {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);

  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Load the conversation list once on mount.
  useEffect(() => {
    fetchConversations()
      .then(setConversations)
      .catch(() => setConversations([]))
      .finally(() => setIsLoadingConversations(false));
  }, []);

  // Load messages whenever the active conversation changes.
  useEffect(() => {
    if (!activeConversationId) {
      setMessages([]);
      return;
    }

    setIsLoadingMessages(true);

    fetchMessages(activeConversationId)
      .then(setMessages)
      .catch(() => setMessages([]))
      .finally(() => setIsLoadingMessages(false));
  }, [activeConversationId]);

  const handleNewChat = useCallback(() => {
    setActiveConversationId(null);
    setMessages([]);
  }, []);

  const handleSelectConversation = useCallback((id) => {
    setActiveConversationId(id);
  }, []);

  const handleDeleteConversation = useCallback(
    async (id) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (id === activeConversationId) handleNewChat();

      try {
        await deleteConversation(id);
      } catch {
        // Backend not wired up yet — the optimistic removal already
        // reflects in the UI, so there's nothing further to do here.
      }
    },
    [activeConversationId, handleNewChat]
  );

  const handleSend = useCallback(
    async (text) => {
      const userMessage = {
        id: generateId("msg"),
        role: "user",
        content: text,
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsSending(true);

      try {
        let conversationId = activeConversationId;

        // First message of a new chat — create the conversation first.
        if (!conversationId) {
          const conversation = await createConversation(text);
          conversationId = conversation.id;
          setConversations((prev) => [conversation, ...prev]);
          setActiveConversationId(conversationId);
        }

        setIsTyping(true);
        const { aiMessage } = await sendMessage(conversationId, text);
        setMessages((prev) => [...prev, aiMessage]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId("msg"),
            role: "assistant",
            content: err.message || "Something went wrong. Please try again.",
            isError: true,
          },
        ]);
      } finally {
        setIsTyping(false);
        setIsSending(false);
      }
    },
    [activeConversationId]
  );

  return (
    <div className="flex h-[calc(100vh-8.5rem)] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
      <ChatSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={handleDeleteConversation}
        isLoading={isLoadingConversations}
      />

      <ChatWindow
        messages={messages}
        isTyping={isTyping}
        isSending={isSending}
        isLoadingMessages={isLoadingMessages}
        onSend={handleSend}
      />
    </div>
  );
}

export default Chat;
