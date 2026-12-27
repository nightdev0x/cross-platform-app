import { type ReactNode, type Ref, useState } from "react";
import { Pressable, TextInput, type TextInputInstance, type TextInputProps, View } from "react-native";

import { useI18n } from "@/i18n";
import { fonts, type, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Icon } from "./Icon";
import { T } from "./Text";

export interface FieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  helper?: string;
  trailing?: ReactNode;
  leading?: ReactNode;
  /** Typed left to right whatever the app language: usernames, emails, passwords. */
  latin?: boolean;
  disabled?: boolean;
  ref?: Ref<TextInputInstance>;
}

export function Field({ label, error, helper, trailing, leading, latin, disabled, style, onFocus, onBlur, ref, multiline, ...props }: FieldProps) {
  const c = useThemeColors();
  const { rtl } = useI18n();
  const [focused, setFocused] = useState(false);
  return (
    <View className="gap-stack">
      <T v="secondary" w="medium">
        {label}
      </T>
      <View
        className={cn(
          "min-h-[52px] flex-row items-center gap-stack rounded-control border bg-input px-inset",
          error ? "border-destructive" : focused ? "border-primary" : "border-border",
          disabled && "opacity-50",
        )}
        style={{ borderWidth: error || focused ? 1.5 : 1 }}
      >
        {leading}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          editable={!disabled}
          multiline={multiline}
          placeholderTextColor={c.mutedForeground}
          selectionColor={c.primary}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            {
              flex: 1,
              minHeight: 48,
              paddingVertical: multiline ? 12 : 0,
              fontFamily: fonts.regular,
              fontSize: type.body,
              color: c.foreground,
              textAlignVertical: multiline ? "top" : "center",
            },
            latin ? { writingDirection: "ltr", textAlign: "left" } : rtl ? { writingDirection: "rtl" } : null,
            style,
          ]}
          {...props}
        />
        {trailing}
      </View>
      {error ? (
        <View className="flex-row items-center gap-inline" accessibilityLiveRegion="polite">
          <Icon name="warning" size={16} color={c.destructive} />
          <T v="secondary" className="flex-1 text-destructive">
            {error}
          </T>
        </View>
      ) : helper ? (
        <T v="secondary" className="text-muted-foreground">
          {helper}
        </T>
      ) : null}
    </View>
  );
}

export function PasswordField(props: FieldProps) {
  const { t } = useI18n();
  const c = useThemeColors();
  const [shown, setShown] = useState(false);
  return (
    <Field
      {...props}
      latin
      secureTextEntry={!shown}
      autoCapitalize="none"
      autoCorrect={false}
      trailing={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={shown ? t("common.hidePassword") : t("common.showPassword")}
          onPress={() => setShown((v) => !v)}
          hitSlop={8}
          className="h-[40px] w-[40px] items-center justify-center rounded-full active:bg-secondary"
        >
          <Icon name={shown ? "eyeSlash" : "eye"} size={22} color={c.mutedForeground} />
        </Pressable>
      }
    />
  );
}

export interface SearchFieldProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  latin?: boolean;
  ref?: Ref<TextInputInstance>;
}

export function SearchField({ value, onChangeText, placeholder, latin, style, ref, ...props }: SearchFieldProps) {
  const c = useThemeColors();
  const { t, rtl } = useI18n();
  return (
    <View className="min-h-[48px] flex-row items-center gap-stack rounded-control bg-secondary px-item">
      <Icon name="search" size={20} color={c.mutedForeground} />
      <TextInput
        ref={ref}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? t("common.search")}
        accessibilityLabel={placeholder ?? t("common.search")}
        placeholderTextColor={c.mutedForeground}
        selectionColor={c.primary}
        returnKeyType="search"
        autoCorrect={false}
        style={[
          { flex: 1, minHeight: 48, paddingVertical: 0, fontFamily: fonts.regular, fontSize: type.body, color: c.foreground },
          latin ? { writingDirection: "ltr", textAlign: "left" } : rtl ? { writingDirection: "rtl" } : null,
          style,
        ]}
        {...props}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("common.clear")}
          onPress={() => onChangeText("")}
          hitSlop={10}
          className="h-[32px] w-[32px] items-center justify-center rounded-full active:bg-border"
        >
          <Icon name="xCircle" size={20} color={c.mutedForeground} />
        </Pressable>
      ) : null}
    </View>
  );
}
