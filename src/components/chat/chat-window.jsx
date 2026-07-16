import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

import Message from "./message";
import Typing from "./typing";
import PromptInput from "./prompt-input";
import Loader from "../../ui/laoder";

/**
 * <ChatWindow
 *   messages={[{ id, role, content, isError }]}
 *   isTyping={false}
 *   isSending={false}
 *   isLoadingMessages={false}
 *   onSend={(text) => ...}
 * />
 */
function ChatWindow({ messages = [], isTyping, isSending, isLoadingMessages, onSend }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex h-full flex-1 flex-col bg-slate-50 dark:bg-slate-900">

      <div className="flex-1 space-y-6 overflow-y-auto p-6">

        {isLoadingMessages && <Loader fullScreen label="Loading conversation..." />}

        {!isLoadingMessages && messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <Sparkles size={26} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              Start a conversation
            </h3>
            <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Ask about a concept, paste an assignment, or request a
              practice question — EDUBot is ready when you are.
            </p>
          </div>
        )}

        {!isLoadingMessages &&
          messages.map((message) => (
            <Message
              key={message.id}
              role={message.role}
              content={message.content}
              isError={message.isError}
            />
          ))}

        {isTyping && <Typing />}

        <div ref={bottomRef} />

      </div>

      <PromptInput onSend={onSend} isSending={isSending} />

    </div>
  );
}

export default ChatWindow;
