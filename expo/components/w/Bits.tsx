import type { ReactNode } from "react";
import { Pressable, Switch, View } from "react-native";

import { useI18n } from "@/i18n";
import { impact } from "@/lib/haptics";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";
import { Stroke } from "./Stroke";
import { T } from "./Text";

/** Saffron count: unread only. */
export function UnreadBadge({ count }: { count: number }) {
  const { t } = useI18n();
  if (count <= 0) return null;
  return (
    <View
      className="h-[22px] min-w-[22px] items-center justify-center rounded-full bg-attention px-[6px]"
      accessible
      accessibilityLabel={t("chats.unreadCount", { n: count })}
    >
      <T v="meta" w="semibold" allowFontScaling={false} className="text-attention-foreground" style={{ lineHeight: 16 }}>
        {count > 99 ? "99+" : String(count)}
      </T>
    </View>
  );
}

export type TagTone = "attention" | "neutral" | "success" | "danger";
/** A small label with 6 pt corners. Saffron is for unread and missed only. */
export function Tag({ label, tone = "neutral", icon }: { label: string; tone?: TagTone; icon?: IconName }) {
  const c = useThemeColors();
  const bg = { attention: "bg-attention", neutral: "bg-secondary", success: "bg-success", danger: "bg-destructive" }[tone];
  const fg = { attention: c.attentionForeground, neutral: c.foreground, success: c.successForeground, danger: c.destructiveForeground }[tone];
  return (
    <View className={cn("flex-row items-center gap-inline self-start rounded-tag px-stack py-[2px]", bg)}>
      {icon ? <Icon name={icon} size={14} color={fg} /> : null}
      <T v="meta" w="medium" style={{ color: fg }}>
        {label}
      </T>
    </View>
  );
}

export interface ListRowProps {
  title: string;
  subtitle?: string;
  icon?: IconName;
  leading?: ReactNode;
  /** A quiet value at the trailing edge, such as the current choice. */
  value?: string;
  trailing?: ReactNode;
  chevron?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  /** No divider under the last row of a list. */
  last?: boolean;
  onPress?: () => void;
  titleWeight?: "regular" | "medium" | "semibold";
  accessibilityLabel?: string;
}

/** An open row: no card, and a hairline that starts at the text. */
export function ListRow({ title, subtitle, icon, leading, value, trailing, chevron, destructive, disabled, last, onPress, titleWeight = "regular", accessibilityLabel }: ListRowProps) {
  const c = useThemeColors();
  const body = (
    <>
      {leading ?? (icon ? <Icon name={icon} color={destructive ? c.destructive : c.foreground} /> : null)}
      <View className={cn("min-h-[56px] flex-1 flex-row items-center gap-item py-item", !last && "border-b-hairline border-border")}>
        <View className="flex-1">
          <T w={titleWeight} className={destructive ? "text-destructive" : undefined}>
            {title}
          </T>
          {subtitle ? (
            <T v="secondary" className="text-muted-foreground">
              {subtitle}
            </T>
          ) : null}
        </View>
        {value ? (
          <T v="secondary" className="text-muted-foreground">
            {value}
          </T>
        ) : null}
        {trailing}
        {chevron ? <Icon name="caretRight" size={18} color={c.mutedForeground} mirror /> : null}
      </View>
    </>
  );
  if (!onPress) return <View className={cn("flex-row items-center gap-inset px-margin", disabled && "opacity-40")}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (value ? `${title}, ${value}` : title)}
      disabled={disabled}
      onPress={onPress}
      className={cn("flex-row items-center gap-inset px-margin active:bg-secondary", disabled && "opacity-40")}
    >
      {body}
    </Pressable>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <T v="secondary" w="medium" accessibilityRole="header" className="px-margin pb-stack pt-group text-muted-foreground">
      {children}
    </T>
  );
}

export interface SwitchRowProps {
  title: string;
  subtitle?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  last?: boolean;
  icon?: IconName;
}

/** The platform's own switch, with a light tap when it flips. */
export function SwitchRow({ title, subtitle, value, onChange, disabled, last, icon }: SwitchRowProps) {
  const c = useThemeColors();
  return (
    <ListRow
      title={title}
      subtitle={subtitle}
      icon={icon}
      last={last}
      disabled={disabled}
      trailing={
        <Switch
          accessibilityLabel={title}
          value={value}
          disabled={disabled}
          onValueChange={(v) => {
            impact();
            onChange(v);
          }}
          trackColor={{ false: c.border, true: c.primary }}
          thumbColor="#FFFFFF"
          ios_backgroundColor={c.border}
        />
      }
    />
  );
}

/** One choice among a few, marked with a filled circle and a check, never by color alone. */
export function ChoiceRow({ title, subtitle, selected, onPress, last }: { title: string; subtitle?: string; selected: boolean; onPress: () => void; last?: boolean }) {
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={title}
      onPress={() => {
        impact();
        onPress();
      }}
      className="flex-row items-center gap-inset px-margin active:bg-secondary"
    >
      <View className={cn("min-h-[56px] flex-1 flex-row items-center gap-item py-item", !last && "border-b-hairline border-border")}>
        <View className="flex-1">
          <T w={selected ? "medium" : "regular"}>{title}</T>
          {subtitle ? (
            <T v="secondary" className="text-muted-foreground">
              {subtitle}
            </T>
          ) : null}
        </View>
        <Icon name={selected ? "checkCircle" : "circle"} fill={selected} color={selected ? c.primary : c.border} />
      </View>
    </Pressable>
  );
}

export function Skeleton({ width, height = 14, round, className }: { width?: number | `${number}%`; height?: number; round?: boolean; className?: string }) {
  return <View className={cn("bg-secondary", round ? "rounded-full" : "rounded-tag", className)} style={{ width, height }} />;
}

export function SkeletonRows({ count = 6 }: { count?: number }) {
  const { t } = useI18n();
  return (
    <View accessible accessibilityLabel={t("common.loading")}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} className="min-h-[72px] flex-row items-center gap-inset px-margin">
          <Skeleton width={52} height={52} round />
          <View className="flex-1 gap-stack">
            <Skeleton width={i % 2 ? "45%" : "60%"} height={14} />
            <Skeleton width={i % 3 ? "80%" : "65%"} height={12} />
          </View>
        </View>
      ))}
    </View>
  );
}

/** Nothing here yet: the one continuous line, a sentence, and the action that fills the screen. */
export function EmptyState({ title, body, action }: { title: string; body?: string; action?: { label: string; onPress: () => void; icon?: IconName } }) {
  return (
    <View className="items-center gap-item px-group py-pause">
      <Stroke variant="static" width={168} />
      <T v="heading" w="medium" center accessibilityRole="header" className="mt-stack">
        {title}
      </T>
      {body ? (
        <T v="secondary" center className="text-muted-foreground">
          {body}
        </T>
      ) : null}
      {action ? <Button label={action.label} icon={action.icon} onPress={action.onPress} compact className="mt-item self-center" /> : null}
    </View>
  );
}

export function ErrorState({ title, body, onRetry }: { title: string; body?: string; onRetry: () => void }) {
  const c = useThemeColors();
  const { t } = useI18n();
  return (
    <View className="items-center gap-item px-group py-pause">
      <Icon name="warning" size={32} color={c.destructive} />
      <T v="heading" w="medium" center accessibilityRole="header">
        {title}
      </T>
      {body ? (
        <T v="secondary" center className="text-muted-foreground">
          {body}
        </T>
      ) : null}
      <Button label={t("common.retry")} icon="retry" variant="secondary" onPress={onRetry} compact className="mt-item self-center" />
    </View>
  );
}

export function OfflineBanner() {
  const c = useThemeColors();
  const { t } = useI18n();
  return (
    <View className="mx-margin mb-stack flex-row items-center gap-item rounded-control bg-secondary px-inset py-item" accessibilityRole="alert">
      <Icon name="offline" size={20} color={c.foreground} />
      <View className="flex-1">
        <T v="secondary" w="medium">
          {t("common.offlineTitle")}
        </T>
        <T v="secondary" className="text-muted-foreground">
          {t("common.offlineBody")}
        </T>
      </View>
    </View>
  );
}
