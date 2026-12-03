import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { generateMessages } from "../utils/dummyMessages";

const PAGE_SIZE = 100;

const ChatSection = ({ chat }) => {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [draft, setDraft] = useState("");

  const scrollRef = useRef(null);
  const loadingGuard = useRef(false);
  const prevScrollHeightRef = useRef(0);
  const prevChatIdRef = useRef(null);

  // Build the full 250-message history for this chat
  const allMessages = useMemo(() => {
    if (!chat) return [];
    return generateMessages(chat.id, 250);
  }, [chat?.id]);

  // Reset on chat change: load newest 100 messages
  useEffect(() => {
    if (!chat) {
      setVisibleMessages([]);
      return;
    }
    const initial = allMessages.slice(-PAGE_SIZE); // newest 100
    setVisibleMessages(initial);
    setHasMore(allMessages.length > initial.length);
    setLoadingOlder(false);
    prevChatIdRef.current = chat.id;

    // scroll to bottom after render
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }, [allMessages, chat?.id]);

  // Load older messages
  const loadOlder = () => {
    if (!hasMore || loadingGuard.current || !chat) return;
    loadingGuard.current = true;
    setLoadingOlder(true);

    // capture current scroll height so we can restore position
    const el = scrollRef.current;
    if (el) prevScrollHeightRef.current = el.scrollHeight;

    // simulate async fetch
    setTimeout(() => {
      const visibleIds = new Set(visibleMessages.map((m) => m.id));
      const olderCandidates = allMessages.filter((m) => !visibleIds.has(m.id));
      const nextBatch = olderCandidates.slice(-PAGE_SIZE); // take next 100 older

      setVisibleMessages((prev) => [...nextBatch, ...prev]);
      setHasMore(olderCandidates.length > nextBatch.length);
      setLoadingOlder(false);
      loadingGuard.current = false;
    }, 250);
  };

  // Maintain scroll position after prepending older messages
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (prevScrollHeightRef.current) {
      const diff = el.scrollHeight - prevScrollHeightRef.current;
      if (diff > 0) el.scrollTop += diff;
      prevScrollHeightRef.current = 0;
    }
  }, [visibleMessages]);

  // Infinite scroll trigger: when user reaches top 20% (i.e. within 20% of top => 80% scrolled up)
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    // 80% threshold when scrolling upward: distance from top <= 20% of viewport
    if (el.scrollTop <= el.clientHeight * 0.2) {
      loadOlder();
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setVisibleMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        sender: "You",
        isSelf: true,
        text,
        timestamp: new Date(),
      },
    ]);
    setDraft("");
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  if (!chat) {
    return (
      <section className="flex-1 flex items-center justify-center bg-[#160702] text-orange-200/40">
        <div className="text-center">
          <p className="text-sm">Select a chat to start messaging</p>
        </div>
      </section>
    );
  }

  const isGroup = chat.type === "group";

  return (
    <section className="flex-1 h-full flex flex-col bg-gradient-to-b from-[#1a0803] to-[#120502] text-white">
      {/* Header */}
      <header className="px-5 py-3 border-b border-orange-500/15 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border ${
                isGroup
                  ? "bg-amber-900/40 border-amber-500/30 text-amber-200"
                  : "bg-orange-900/50 border-orange-500/30 text-orange-200"
              }`}
            >
              {isGroup ? (
                <svg
                  className="w-5 h-5 text-amber-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              ) : (
                chat.initials
              )}
            </div>
            {!isGroup && chat.online && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#1a0803]" />
            )}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold truncate">{chat.name}</h2>
            <p className="text-[11px] text-orange-200/50 truncate">
              {isGroup
                ? `${chat.members} members`
                : chat.online
                ? "Online"
                : "Offline"}
            </p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
      >
        {/* Loading indicator at top */}
        <div className="flex justify-center py-2">
          {loadingOlder ? (
            <span className="text-xs text-orange-300/70 animate-pulse">
              Loading older messages...
            </span>
          ) : !hasMore ? (
            <span className="text-xs text-orange-200/30">
              Beginning of conversation
            </span>
          ) : (
            <span className="text-xs text-orange-200/30">
              Scroll up to load more
            </span>
          )}
        </div>

        {visibleMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}
          >
            <div className="max-w-[70%]">
              {!msg.isSelf && isGroup && (
                <p className="text-[10px] text-orange-300/70 mb-0.5 ml-1">
                  {msg.sender}
                </p>
              )}
              <div
                className={`px-3 py-2 rounded-2xl text-sm leading-relaxed break-words ${
                  msg.isSelf
                    ? "bg-orange-600/70 text-white rounded-br-md"
                    : "bg-black/40 border border-orange-500/15 text-orange-50 rounded-bl-md"
                }`}
              >
                {msg.text}
              </div>
              <p
                className={`text-[10px] text-orange-200/40 mt-0.5 ${
                  msg.isSelf ? "text-right mr-1" : "ml-1"
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSend}
        className="px-4 py-3 border-t border-orange-500/15 flex items-center gap-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Message ${chat.name}...`}
          className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-black/30 border border-orange-500/20 text-white placeholder:text-orange-200/40 focus:outline-none focus:border-orange-400/60 transition-colors"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-orange-600/80 hover:bg-orange-600 text-sm font-medium text-white transition-colors"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ChatSection;