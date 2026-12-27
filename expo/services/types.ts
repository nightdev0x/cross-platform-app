// Contracts the screens depend on. The implementations in use live in `mock/`; swap them in `services/index.ts`.
export type Lang = "en" | "ar";
export type ThemeChoice = "system" | "light" | "dark";
export type Audience = "everyone" | "contacts" | "nobody";
export type Relationship = "none" | "requested" | "incoming" | "contact" | "blocked";
export type PhotoKey = "coffee" | "skyline" | "desert";
export type SignInMethod = "email" | "google" | "facebook" | "apple";
export type SocialOutcome = "existing" | "new" | "cancelled" | "error";

export interface User {
  id: string;
  /** Written the way the person writes it, Arabic or Latin. */
  name: string;
  username: string;
  bio: string;
  joined: number;
  /** Index into the muted avatar tones. */
  tone: number;
  photo?: PhotoKey | null;
  online: boolean;
  lastActive: number;
  /** Whether this person lets others see when they are online. */
  sharesPresence: boolean;
  relationship: Relationship;
}

export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";
export type CallKind = "audio" | "video";

export interface Message {
  id: string;
  convId: string;
  mine: boolean;
  at: number;
  kind: "text" | "image" | "missedCall";
  text?: string;
  image?: PhotoKey;
  /** 0 to 1 while a photo uploads. */
  progress?: number;
  status?: MessageStatus;
  callKind?: CallKind;
}

export interface Conversation {
  id: string;
  userId: string;
  unread: number;
  typing: boolean;
  /** How many more pages of older messages the demo can still load. */
  olderPages: number;
}

export type CallResult = "answered" | "missed" | "cancelled" | "rejected" | "failed";
export interface CallLog {
  id: string;
  userId: string;
  kind: CallKind;
  direction: "incoming" | "outgoing";
  result: CallResult;
  at: number;
  /** Seconds. */
  duration: number;
}

export type CallPhase =
  | "calling"
  | "incoming"
  | "connecting"
  | "connected"
  | "reconnecting"
  | "ended"
  | "rejected"
  | "missed"
  | "cancelled"
  | "failed"
  | "micDenied"
  | "cameraDenied";

export interface ActiveCall {
  id: string;
  userId: string;
  kind: CallKind;
  direction: "incoming" | "outgoing";
  phase: CallPhase;
  connectedAt: number | null;
  /** Seconds, set once the call is over. */
  duration: number;
  muted: boolean;
  speaker: boolean;
  cameraOff: boolean;
  frontCamera: boolean;
  minimized: boolean;
  /** Opened from the Design gallery to show one state; nothing advances on its own. */
  preview: boolean;
}

export type BannerKind = "message" | "missedCall" | "request";

export interface AuthService {
  register(email: string, password: string): Promise<void>;
  resendVerification(): Promise<void>;
  confirmEmail(): void;
  logIn(email: string, password: string): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  socialSignIn(method: Exclude<SignInMethod, "email">, outcome: SocialOutcome): Promise<"existing" | "new">;
  checkUsername(username: string): Promise<"available" | "taken">;
  setUsername(username: string): void;
  saveProfile(profile: { name: string; bio: string; photo: PhotoKey | null }): void;
  finishOnboarding(): void;
  changePassword(current: string, next: string): Promise<void>;
  logOut(): void;
  deleteAccount(): void;
}

export interface ChatService {
  open(convId: string): void;
  ensureConversation(userId: string): string;
  sendText(convId: string, text: string): void;
  sendPhoto(convId: string, photo: PhotoKey): void;
  retry(convId: string, messageId: string): void;
  deleteForMe(convId: string, messageId: string): void;
  loadOlder(convId: string): Promise<void>;
  refresh(): Promise<void>;
}

export interface ContactsService {
  search(username: string): Promise<User[]>;
  sendRequest(userId: string): void;
  cancelRequest(userId: string): void;
  accept(userId: string): void;
  reject(userId: string): void;
  remove(userId: string): void;
  block(userId: string): void;
  unblock(userId: string): void;
  report(userId: string, category: string, details: string): Promise<void>;
}

export interface CallingService {
  start(userId: string, kind: CallKind): void;
  simulateIncoming(userId: string, kind: CallKind): void;
  /** Shows one call state as a still, for the Design gallery. */
  preview(phase: CallPhase, kind: CallKind): void;
  accept(): void;
  reject(): void;
  hangUp(): void;
  toggleMute(): void;
  toggleSpeaker(): void;
  toggleCamera(): void;
  flipCamera(): void;
  minimize(): void;
  expand(): void;
  dismiss(): void;
}
