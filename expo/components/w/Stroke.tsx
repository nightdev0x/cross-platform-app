import { useEffect, useMemo } from "react";
import { View } from "react-native";
import Animated, { Easing, useAnimatedProps, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

import { useI18n } from "@/i18n";
import { useReduceMotion } from "@/lib/motion";
import { useThemeColors } from "@/lib/theme";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const WEIGHT = 3;
const TAU = Math.PI * 2;

export type StrokeVariant = "static" | "typing" | "connecting" | "waveform" | "reconnecting";

export interface StrokeProps {
  variant: StrokeVariant;
  width: number;
  color?: string;
  /** Static only: draw the line once when it appears. */
  draw?: boolean;
  /** Waveform only: 0 flattens the line, as when muted. */
  level?: number;
}

/** A baseline that rises into one soft loop and settles, like the joining line of Arabic script. */
function loop(width: number, height: number) {
  const n = 96;
  const a = height * 0.3;
  const base = height - WEIGHT;
  let d = "";
  let length = 0;
  let px = 0;
  let py = 0;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = Math.min(1, Math.max(0, (t - 0.3) / 0.4));
    const s = u * u * (3 - 2 * u);
    const x = WEIGHT + t * (width - WEIGHT * 2) - a * Math.sin(TAU * s);
    const y = base - a * (1 - Math.cos(TAU * s));
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
    if (i) length += Math.hypot(x - px, y - py);
    px = x;
    py = y;
  }
  return { d, length };
}

function wave(width: number, height: number, phase: number, amp: number, cycles: number, segments: number) {
  "worklet";
  let d = "";
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = WEIGHT + t * (width - WEIGHT * 2);
    const y = height / 2 + Math.sin(t * cycles * TAU + phase) * amp * Math.sin(Math.PI * t);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

/**
 * The Stroke: Wasl's one signature line, and it always means connection. Use it only for typing, calling, a live
 * audio call, reconnecting, empty states and the launch screen (the tab indicator draws the same line).
 */
export function Stroke({ variant, width, color, draw, level = 1 }: StrokeProps) {
  const c = useThemeColors();
  const { rtl } = useI18n();
  const still = useReduceMotion();
  const height = variant === "static" ? Math.round(width * 0.26) : variant === "waveform" ? 56 : variant === "typing" ? 16 : 12;
  const shape = useMemo(() => loop(width, height), [width, height]);
  const phase = useSharedValue(0);
  const progress = useSharedValue(variant === "static" && draw && !still ? 0 : 1);
  const amount = useSharedValue(level);

  useEffect(() => {
    amount.value = withTiming(level, { duration: 200 });
  }, [level, amount]);

  useEffect(() => {
    if (still) return;
    if (variant === "static") {
      if (draw) progress.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
      return;
    }
    const period = variant === "typing" ? 900 : variant === "waveform" ? 1100 : variant === "connecting" ? 2200 : 1400;
    phase.value = 0;
    phase.value = withRepeat(withTiming(TAU, { duration: period, easing: Easing.linear }), -1, variant === "reconnecting");
  }, [variant, draw, still, phase, progress]);

  const line = width * 1.03;
  const animated = useAnimatedProps(() => {
    if (variant === "static") return { d: shape.d, strokeDashoffset: shape.length * (1 - progress.value) };
    if (variant === "typing") return { d: wave(width, height, -phase.value, 4, 1.5, 18), strokeDashoffset: 0 };
    if (variant === "waveform") return { d: wave(width, height, -phase.value, 3 + 15 * amount.value, 3, 48), strokeDashoffset: 0 };
    // Connecting: the line leaves me, reaches them and travels on. Reconnecting: it stays whole here and the gaps open below.
    const travel = variant === "connecting" && !still ? phase.value / Math.PI : 1;
    return { d: wave(width, height, 0, variant === "connecting" ? 2.5 : 0, 2, 24), strokeDashoffset: line * (1 - travel) };
  });
  const dashes = useAnimatedProps(() => {
    const gap = variant === "reconnecting" ? (still ? 8 : 9 * Math.sin(phase.value / 2)) : 0;
    return { strokeDasharray: variant === "reconnecting" ? [10, gap] : variant === "static" ? [shape.length, shape.length] : variant === "connecting" ? [line, line * 1.2] : [0, 0] };
  });

  return (
    <View style={{ width, height, transform: [{ scaleX: rtl ? -1 : 1 }] }} accessible={false} importantForAccessibility="no-hide-descendants">
      <Svg width={width} height={height}>
        <AnimatedPath
          animatedProps={[animated, dashes]}
          stroke={color ?? c.primary}
          strokeWidth={WEIGHT}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    </View>
  );
}
