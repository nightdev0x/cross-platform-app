import type { ReactNode } from "react";
import { View, type ViewStyle } from "react-native";

import { useI18n } from "@/i18n";

/**
 * Sets the layout direction for everything inside it. The root layout and every Modal (which is its own root on a
 * phone) wrap their content in one, so start/end, rows and text follow the chosen language without a restart.
 */
export function Dir({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { rtl } = useI18n();
  return <View style={[{ flex: 1, direction: rtl ? "rtl" : "ltr" }, style]}>{children}</View>;
}
