import { create } from "zustand";

import type { IconName } from "./Icon";

export interface ToastData {
  id: number;
  message: string;
  icon?: IconName;
  action?: { label: string; onPress: () => void };
}

interface UiState {
  toast: ToastData | null;
  show: (toast: Omit<ToastData, "id">) => void;
  hide: (id: number) => void;
}

let next = 1;
export const useUi = create<UiState>((set, get) => ({
  toast: null,
  show: (toast) => set({ toast: { ...toast, id: next++ } }),
  hide: (id) => {
    if (get().toast?.id === id) set({ toast: null });
  },
}));

/** A short message at the bottom of the screen. */
export const toast = (message: string, options: Omit<ToastData, "id" | "message"> = {}) => useUi.getState().show({ message, ...options });
