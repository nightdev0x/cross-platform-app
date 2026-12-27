import type { ActiveCall, CallingService, CallKind, CallLog, CallPhase } from "@/services/types";

import { newId } from "./data";
import { get } from "./store";

let timers: ReturnType<typeof setTimeout>[] = [];
const clear = () => {
  timers.forEach(clearTimeout);
  timers = [];
};
const later = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

function begin(userId: string, kind: CallKind, direction: ActiveCall["direction"], phase: CallPhase, preview = false) {
  clear();
  get().set({
    activeCall: {
      id: newId("call"),
      userId,
      kind,
      direction,
      phase,
      connectedAt: phase === "connected" || phase === "reconnecting" ? Date.now() - (preview ? 83_000 : 0) : null,
      duration: preview ? 83 : 0,
      muted: false,
      speaker: kind === "video",
      cameraOff: false,
      frontCamera: true,
      minimized: false,
      preview,
    },
  });
}

function log(result: CallLog["result"], duration = 0) {
  const call = get().activeCall;
  if (!call || call.preview) return;
  const entry: CallLog = { id: newId("c"), userId: call.userId, kind: call.kind, direction: call.direction, result, at: Date.now(), duration };
  get().set({ calls: [entry, ...get().calls] });
}

function connect() {
  get().patchCall({ phase: "connecting" });
  later(1600, () => get().patchCall({ phase: "connected", connectedAt: Date.now() }));
}

export const mockCalling: CallingService = {
  start(userId, kind) {
    begin(userId, kind, "outgoing", "calling");
    later(2600, connect);
  },
  simulateIncoming(userId, kind) {
    begin(userId, kind, "incoming", "incoming");
    // Nobody answers: after 20 seconds the call counts as missed.
    later(20_000, () => {
      log("missed");
      get().patchCall({ phase: "missed" });
    });
  },
  preview(phase, kind) {
    const incoming = phase === "incoming" || phase === "missed";
    begin("noura", kind, incoming ? "incoming" : "outgoing", phase, true);
  },
  accept() {
    clear();
    connect();
  },
  reject() {
    clear();
    log("rejected");
    get().set({ activeCall: null });
  },
  hangUp() {
    const call = get().activeCall;
    if (!call) return;
    clear();
    if (call.phase === "connected" || call.phase === "reconnecting") {
      const duration = call.preview ? call.duration : Math.max(1, Math.round((Date.now() - (call.connectedAt ?? Date.now())) / 1000));
      log("answered", duration);
      get().patchCall({ phase: "ended", duration, minimized: false });
    } else if (call.phase === "calling" || call.phase === "connecting") {
      log("cancelled");
      get().patchCall({ phase: "cancelled", minimized: false });
    } else {
      get().set({ activeCall: null });
    }
  },
  toggleMute: () => get().patchCall({ muted: !get().activeCall?.muted }),
  toggleSpeaker: () => get().patchCall({ speaker: !get().activeCall?.speaker }),
  toggleCamera: () => get().patchCall({ cameraOff: !get().activeCall?.cameraOff }),
  flipCamera: () => get().patchCall({ frontCamera: !get().activeCall?.frontCamera }),
  minimize: () => get().patchCall({ minimized: true }),
  expand: () => get().patchCall({ minimized: false }),
  dismiss() {
    clear();
    get().set({ activeCall: null });
  },
};
