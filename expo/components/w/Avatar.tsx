import { Image } from "expo-image";
import { View } from "react-native";

import { useI18n } from "@/i18n";
import { photos } from "@/mock/data";
import { fonts, useThemeColors } from "@/lib/theme";
import type { PhotoKey } from "@/services/types";

import { T } from "./Text";

// Muted tones, each dark enough for a white initial.
export const tones = ["#56659F", "#7A6898", "#3F7C77", "#96644F", "#627349", "#875A78"];

export interface AvatarProps {
  name: string;
  tone: number;
  size?: number;
  photo?: PhotoKey | null;
  /** Shows the presence dot; leave undefined when presence is hidden. */
  online?: boolean;
  /** The surface behind the avatar, so the dot's ring matches it. */
  ring?: string;
}

function initial(name: string) {
  const first = name.trim().replace(/^ال/, "")[0] ?? "?";
  return first.toUpperCase();
}

export function Avatar({ name, tone, size = 48, photo, online, ring }: AvatarProps) {
  const c = useThemeColors();
  const { t } = useI18n();
  const dot = Math.max(12, Math.round(size * 0.26));
  return (
    <View style={{ width: size, height: size }} accessible accessibilityLabel={online ? `${name}, ${t("presence.online")}` : name}>
      <View
        style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: tones[tone % tones.length], overflow: "hidden" }}
        className="items-center justify-center"
      >
        {photo ? (
          <Image source={photos[photo]} style={{ width: size, height: size }} contentFit="cover" accessible={false} />
        ) : (
          <T
            allowFontScaling={false}
            style={{ fontFamily: fonts.medium, fontSize: Math.round(size * 0.4), lineHeight: Math.round(size * 0.62), color: "#FFFFFF" }}
          >
            {initial(name)}
          </T>
        )}
      </View>
      {online ? (
        <View
          style={{
            position: "absolute",
            end: 0,
            bottom: 0,
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            backgroundColor: c.success,
            borderWidth: 2,
            borderColor: ring ?? c.background,
          }}
        />
      ) : null}
    </View>
  );
}
