import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { hasArabic, useI18n } from "@/i18n";
import { fonts, type } from "@/lib/theme";
import { cn } from "@/lib/utils";

export interface TProps extends RNTextProps {
  /** Type scale step: display 32, title 24, heading 18, body 16, secondary 14, meta 12. */
  v?: keyof typeof type;
  /** 400, 500 or 600; no other weights exist in the app. */
  w?: keyof typeof fonts;
  center?: boolean;
}

/** All text in the app: Readex Pro, the type scale, and a taller line for Arabic. */
export function T({ v = "body", w = "regular", center, className, style, children, ...props }: TProps) {
  const { rtl } = useI18n();
  const size = type[v];
  const arabic = rtl || (typeof children === "string" && hasArabic(children));
  return (
    <RNText
      className={cn("text-foreground", className)}
      style={[
        { fontFamily: fonts[w], fontSize: size, lineHeight: Math.round(size * (arabic ? 1.6 : 1.4)) },
        center ? { textAlign: "center" } : null,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
