// The one place that decides which implementations the screens use. Today they are the local mocks in `mock/`;
// replace each export with a real service that satisfies the same interface.
import { mockAuth } from "@/mock/auth";
import { mockCalling } from "@/mock/calling";
import { mockChat } from "@/mock/chat";
import { mockContacts } from "@/mock/contacts";

import type { AuthService, CallingService, ChatService, ContactsService } from "./types";

export const auth: AuthService = mockAuth;
export const chat: ChatService = mockChat;
export const contacts: ContactsService = mockContacts;
export const calling: CallingService = mockCalling;

export { DemoError } from "@/mock/auth";
export { copyText } from "@/mock/clipboard";
export { photoKeys, photos } from "@/mock/data";
export { canSeePresence, defaultSettings, useStore } from "@/mock/store";
export type { Banner, ListState, Settings } from "@/mock/store";
export * from "./types";
