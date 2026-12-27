import type { ContactsService } from "@/services/types";

import { get } from "./store";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const mockContacts: ContactsService = {
  async search(username) {
    await wait(900);
    const q = username.trim().replace(/^@/, "").toLowerCase();
    // Typing "error" shows the failed-search state in the demo.
    if (q === "error") throw new Error("network");
    if (!q) return [];
    return Object.values(get().users).filter((u) => u.relationship !== "blocked" && u.username.toLowerCase().includes(q));
  },
  sendRequest(userId) {
    get().patchUser(userId, { relationship: "requested" });
  },
  cancelRequest(userId) {
    get().patchUser(userId, { relationship: "none" });
  },
  accept(userId) {
    get().patchUser(userId, { relationship: "contact" });
  },
  reject(userId) {
    get().patchUser(userId, { relationship: "none" });
  },
  remove(userId) {
    get().patchUser(userId, { relationship: "none" });
  },
  block(userId) {
    const s = get();
    s.patchUser(userId, { relationship: "blocked" });
    // Blocking hides their conversation straight away.
    get().set({ conversations: get().conversations.filter((c) => c.userId !== userId) });
  },
  unblock(userId) {
    get().patchUser(userId, { relationship: "none" });
  },
  async report() {
    await wait(900);
  },
};
