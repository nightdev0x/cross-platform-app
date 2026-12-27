import { ActivityIndicator, Pressable, View, type PressableProps } from "react-native";

import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Icon, type IconName } from "./Icon";
import { T } from "./Text";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "destructive";

export interface ButtonProps extends Omit<PressableProps, "children"> {
  label: string;
  variant?: ButtonVariant;
  icon?: IconName;
  loading?: boolean;
  /** Hug the label instead of filling the width. */
  compact?: boolean;
  className?: string;
}

const shell: Record<ButtonVariant, string> = {
  primary: "bg-primary active:bg-primary-pressed",
  secondary: "border border-border bg-card active:bg-secondary",
  quiet: "active:bg-secondary",
  destructive: "bg-destructive active:opacity-80",
};
const text: Record<ButtonVariant, string> = {
  primary: "text-primary-foreground",
  secondary: "text-foreground",
  quiet: "text-primary",
  destructive: "text-destructive-foreground",
};

export function Button({ label, variant = "primary", icon, loading, disabled, compact, className, ...props }: ButtonProps) {
  const c = useThemeColors();
  const ink = { primary: c.primaryForeground, secondary: c.foreground, quiet: c.primary, destructive: c.destructiveForeground }[variant];
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      disabled={off}
      className={cn(
        "flex-row items-center justify-center gap-stack rounded-control px-margin",
        compact ? "min-h-[48px] self-start" : "min-h-[52px]",
        shell[variant],
        disabled && !loading && "opacity-40",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={ink} />
      ) : (
        <>
          {icon ? <Icon name={icon} size={20} color={ink} /> : null}
          <T w="medium" className={text[variant]}>
            {label}
          </T>
        </>
      )}
    </Pressable>
  );
}

export interface IconButtonProps extends Omit<PressableProps, "children"> {
  icon: IconName;
  label: string;
  color?: string;
  fill?: boolean;
  mirror?: boolean;
  size?: number;
  className?: string;
}

/** A 48 pt target around one icon. */
export function IconButton({ icon, label, color, fill, mirror, size = 24, className, disabled, ...props }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      className={cn("h-[48px] w-[48px] items-center justify-center rounded-full active:bg-secondary", disabled && "opacity-40", className)}
      {...props}
    >
      <View>
        <Icon name={icon} size={size} color={color} fill={fill} mirror={mirror} />
      </View>
    </Pressable>
  );
}
