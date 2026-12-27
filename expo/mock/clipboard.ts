import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";

// expo-clipboard is native: on a phone whose app shell was built before it was added, the module is missing.
const available = Platform.OS === "web" || !!requireOptionalNativeModule("ExpoClipboard");

/** Copies text; false when this phone's app shell has no clipboard module yet. */
export async function copyText(text: string): Promise<boolean> {
  if (!available) return false;
  try {
    const Clipboard = require("expo-clipboard") as typeof import("expo-clipboard");
    await Clipboard.setStringAsync(text);
    return true;
  } catch {
    return false;
  }
}
