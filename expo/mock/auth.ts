import type { AuthService } from "@/services/types";

import { takenUsernames } from "./data";
import { get } from "./store";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export class DemoError extends Error {
  constructor(public code: "emailTaken" | "wrongCredentials" | "network" | "cancelled" | "wrongPassword") {
    super(code);
  }
}

export const mockAuth: AuthService = {
  async register(email) {
    await wait(1200);
    if (email.toLowerCase().includes("taken")) throw new DemoError("emailTaken");
    get().set({ session: { signedIn: false, method: "email", email } });
  },
  async resendVerification() {
    await wait(700);
  },
  confirmEmail() {},
  async logIn(email, password) {
    await wait(1100);
    // The demo has no accounts: a short password stands in for a wrong one.
    if (password.length < 8) throw new DemoError("wrongCredentials");
    get().set({ session: { signedIn: true, method: "email", email } });
  },
  async requestPasswordReset() {
    await wait(1000);
  },
  async socialSignIn(method, outcome) {
    await wait(1600);
    if (outcome === "cancelled") throw new DemoError("cancelled");
    if (outcome === "error") throw new DemoError("network");
    get().set({ session: { signedIn: outcome === "existing", method, email: "" } });
    return outcome;
  },
  async checkUsername(username) {
    await wait(650);
    return takenUsernames.includes(username.toLowerCase()) ? "taken" : "available";
  },
  setUsername(username) {
    get().set({ me: { ...get().me, username } });
  },
  saveProfile(profile) {
    get().set({ me: { ...get().me, ...profile } });
  },
  finishOnboarding() {
    get().set({ session: { ...get().session, signedIn: true } });
  },
  async changePassword(current) {
    await wait(900);
    if (current.length < 8) throw new DemoError("wrongPassword");
  },
  logOut() {
    get().resetData();
    get().set({ session: { signedIn: false, method: null, email: "" } });
  },
  deleteAccount() {
    get().resetData();
    get().set({ session: { signedIn: false, method: null, email: "" } });
  },
};
