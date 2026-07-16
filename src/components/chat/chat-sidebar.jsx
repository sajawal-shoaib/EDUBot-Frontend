import { useState } from "react";
import { Plus, Search, Trash2, MessageSquare } from "lucide-react";

import { cn } from "../../utils/cn";
import { formatRelativeTime, truncateText } from "../../utils/helpers";

/**
 * <ChatSidebar
 *   conversations={[{ id, title, updatedAt }]}
 *   activeConversationId={activeId}
 *   onSelectConversation={(id) => ...}
 *   onNewChat={() => ...}
 *   onDeleteConversation={(id) => ...}
 * />
 */
function ChatSidebar({
  conversations = [],
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  isLoading = false,
}) {
  const [query, setQuery] = useState("");

  const filtered = conversations.filter((c) =>
    c.title?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <aside className="flex h-full w-72 flex-shrink-0 flex-col border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">

      <div className="p-4">
        <button
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="px-4 pb-3">
        <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2">
          <Search className="text-slate-400 dark:text-slate-500" size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chats..."
            className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {isLoading && (
          <p className="px-3 py-4 text-sm text-slate-400 dark:text-slate-500">Loading chats...</p>
        )}

        {!isLoading && filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-3 py-10 text-center">
            <MessageSquare className="text-slate-300" size={28} />
            <p className="text-sm text-slate-400 dark:text-slate-500">
              {conversations.length === 0
                ? "No conversations yet"
                : "No matches found"}
            </p>
          </div>
        )}

        {filtered.map((conversation) => (
          <div
            key={conversation.id}
            className={cn(
              "group flex cursor-pointer items-center gap-2 rounded-xl px-3 py-3 transition",
              conversation.id === activeConversationId
                ? "bg-indigo-50"
                : "hover:bg-slate-50 dark:hover:bg-slate-700"
            )}
            onClick={() => onSelectConversation(conversation.id)}
          >
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "truncate text-sm font-medium",
                  conversation.id === activeConversationId
                    ? "text-indigo-700"
                    : "text-slate-700 dark:text-slate-200"
                )}
              >
                {truncateText(conversation.title || "New conversation", 32)}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {formatRelativeTime(conversation.updatedAt)}
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteConversation?.(conversation.id);
              }}
              className="opacity-0 text-slate-400 dark:text-slate-500 transition hover:text-red-500 group-hover:opacity-100"
              aria-label="Delete conversation"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

    </aside>
  );
}

export default ChatSidebar;
