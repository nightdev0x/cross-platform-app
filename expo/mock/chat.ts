import type { ChatService, Message } from "@/services/types";

import { newId, olderPool, replies } from "./data";
import { get } from "./store";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const later = (ms: number, fn: () => void) => setTimeout(fn, ms);
const hasArabic = (s: string) => /[\u0600-\u06FF]/.test(s);

function append(convId: string, message: Message) {
  const s = get();
  s.set({ messages: { ...s.messages, [convId]: [...(s.messages[convId] ?? []), message] } });
}

function find(convId: string, id: string) {
  return (get().messages[convId] ?? []).find((m) => m.id === id);
}

/** The demo's delivery story: sending, sent, delivered, read, then the other person types and answers. */
function deliver(convId: string, id: string) {
  const patch = (status: Message["status"]) => {
    if (find(convId, id)) get().patchMessage(convId, id, { status });
  };
  if (get().offline) {
    later(1200, () => patch("failed"));
    return;
  }
  const blocked = get().users[convId]?.relationship === "blocked";
  later(500, () => patch("sent"));
  if (blocked) return;
  later(1300, () => patch("delivered"));
  // Read receipts are mutual: with mine off, I don't see theirs either.
  later(2400, () => {
    if (get().settings.readReceipts) patch("read");
  });
  later(3000, () => get().patchConversation(convId, { typing: true }));
  later(5200, () => {
    get().patchConversation(convId, { typing: false });
    const pool = replies[convId] ?? replies.default;
    append(convId, { id: newId("m"), convId, mine: false, at: Date.now(), kind: "text", text: pool[Math.floor(Math.random() * pool.length)] });
  });
}

export const mockChat: ChatService = {
  open(convId) {
    get().patchConversation(convId, { unread: 0 });
  },
  ensureConversation(userId) {
    const s = get();
    if (!s.conversations.some((c) => c.id === userId)) {
      s.set({
        conversations: [{ id: userId, userId, unread: 0, typing: false, olderPages: 0 }, ...s.conversations],
        messages: { ...s.messages, [userId]: s.messages[userId] ?? [] },
      });
    }
    return userId;
  },
  sendText(convId, text) {
    const id = newId("m");
    append(convId, { id, convId, mine: true, at: Date.now(), kind: "text", text, status: "sending" });
    deliver(convId, id);
  },
  sendPhoto(convId, photo) {
    const id = newId("m");
    append(convId, { id, convId, mine: true, at: Date.now(), kind: "image", image: photo, progress: 0, status: "sending" });
    const step = () => {
      const m = find(convId, id);
      if (!m) return;
      if (get().offline && (m.progress ?? 0) >= 0.4) {
        get().patchMessage(convId, id, { status: "failed" });
        return;
      }
      const progress = Math.min(1, (m.progress ?? 0) + 0.14);
      get().patchMessage(convId, id, { progress });
      if (progress < 1) later(260, step);
      else deliver(convId, id);
    };
    later(260, step);
  },
  retry(convId, messageId) {
    const m = find(convId, messageId);
    if (!m) return;
    get().patchMessage(convId, messageId, { status: "sending", progress: m.kind === "image" ? 0 : undefined, at: Date.now() });
    if (m.kind === "image") {
      const step = () => {
        const now = find(convId, messageId);
        if (!now) return;
        if (get().offline && (now.progress ?? 0) >= 0.4) return get().patchMessage(convId, messageId, { status: "failed" });
        const progress = Math.min(1, (now.progress ?? 0) + 0.14);
        get().patchMessage(convId, messageId, { progress });
        if (progress < 1) later(260, step);
        else deliver(convId, messageId);
      };
      later(260, step);
    } else deliver(convId, messageId);
  },
  deleteForMe(convId, messageId) {
    const s = get();
    s.set({ messages: { ...s.messages, [convId]: (s.messages[convId] ?? []).filter((m) => m.id !== messageId) } });
  },
  async loadOlder(convId) {
    const conv = get().conversations.find((c) => c.id === convId);
    if (!conv || conv.olderPages <= 0) return;
    await wait(1000);
    const s = get();
    const current = s.messages[convId] ?? [];
    const first = current[0]?.at ?? Date.now();
    const pool = olderPool[current.some((m) => m.text && hasArabic(m.text)) ? "ar" : "en"];
    const older: Message[] = pool.map((text, i) => ({
      id: newId("m"),
      convId,
      mine: i % 3 === 1,
      at: first - (pool.length - i) * 47 * 60_000 - 26 * 3_600_000,
      kind: "text",
      text,
      status: i % 3 === 1 ? "read" : undefined,
    }));
    s.set({ messages: { ...s.messages, [convId]: [...older, ...current] } });
    get().patchConversation(convId, { olderPages: conv.olderPages - 1 });
  },
  async refresh() {
    await wait(900);
  },
};
