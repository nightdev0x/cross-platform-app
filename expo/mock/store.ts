// The prototype's whole state, in memory. Only settings, the session and my profile are kept between launches.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type {
  ActiveCall,
  Audience,
  BannerKind,
  CallLog,
  Conversation,
  Lang,
  Message,
  PhotoKey,
  SignInMethod,
  ThemeChoice,
  User,
} from "@/services/types";

import { seedCalls, seedConversations, seedMe, seedMessages, seedUsers } from "./data";

export type ListState = "normal" | "loading" | "empty" | "error";

export interface Settings {
  language: Lang;
  theme: ThemeChoice;
  onlineStatus: Audience;
  lastActive: Audience;
  readReceipts: boolean;
  notifyMessages: boolean;
  notifyCalls: boolean;
  notifyMissed: boolean;
  notifyRequests: boolean;
  systemNotifications: boolean;
}

export interface Session {
  signedIn: boolean;
  method: SignInMethod | null;
  email: string;
}

export interface Banner {
  id: number;
  kind: BannerKind;
  userId: string;
  text: string;
}

export interface AppState {
  settings: Settings;
  session: Session;
  me: typeof seedMe;
  users: Record<string, User>;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  calls: CallLog[];
  activeCall: ActiveCall | null;
  banner: Banner | null;
  offline: boolean;
  chatsState: ListState;
  set: (patch: Partial<AppState>) => void;
  setSettings: (patch: Partial<Settings>) => void;
  patchUser: (id: string, patch: Partial<User>) => void;
  patchMessage: (convId: string, id: string, patch: Partial<Message>) => void;
  patchConversation: (id: string, patch: Partial<Conversation>) => void;
  patchCall: (patch: Partial<ActiveCall>) => void;
  resetData: () => void;
}

const fresh = () => ({
  users: Object.fromEntries(seedUsers.map((u) => [u.id, { ...u }])),
  conversations: seedConversations.map((c) => ({ ...c })),
  messages: Object.fromEntries(Object.entries(seedMessages).map(([k, v]) => [k, v.map((m) => ({ ...m }))])),
  calls: seedCalls.map((c) => ({ ...c })),
  activeCall: null,
  banner: null,
  offline: false,
  chatsState: "normal" as ListState,
});

export const defaultSettings: Settings = {
  language: "en",
  theme: "system",
  onlineStatus: "everyone",
  lastActive: "contacts",
  readReceipts: true,
  notifyMessages: true,
  notifyCalls: true,
  notifyMissed: true,
  notifyRequests: true,
  systemNotifications: false,
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      session: { signedIn: false, method: null, email: "" },
      me: { ...seedMe },
      ...fresh(),
      set: (patch) => set(patch),
      setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      patchUser: (id, patch) => set((s) => ({ users: { ...s.users, [id]: { ...s.users[id], ...patch } } })),
      patchMessage: (convId, id, patch) =>
        set((s) => ({
          messages: { ...s.messages, [convId]: (s.messages[convId] ?? []).map((m) => (m.id === id ? { ...m, ...patch } : m)) },
        })),
      patchConversation: (id, patch) =>
        set((s) => ({ conversations: s.conversations.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      patchCall: (patch) => set((s) => (s.activeCall ? { activeCall: { ...s.activeCall, ...patch } } : {})),
      resetData: () => set({ ...fresh(), me: { ...seedMe } }),
    }),
    {
      name: "wasl.prototype.v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ settings: s.settings, session: s.session, me: s.me }),
    },
  ),
);

export const get = () => useStore.getState();
export type { PhotoKey };

/** Whether I may see this person's presence: they share it, and my own privacy setting returns the favour. */
export function canSeePresence(user: User, mine: Audience): boolean {
  if (!user.sharesPresence || user.relationship === "blocked") return false;
  if (mine === "nobody") return false;
  if (mine === "contacts") return user.relationship === "contact";
  return true;
}
