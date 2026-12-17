import {
  ClipboardList, Car, PawPrint, HeartHandshake, Heart, Trophy, FlaskConical, BookOpen, MapPin, BadgeCheck,
  Zap, Waves, Activity, Magnet, Flame, Sun, Stethoscope, Bone, Brain, Dumbbell, ShieldCheck, Target, Scissors, type LucideProps,
} from "lucide-react";

const map = {
  ClipboardList, Car, PawPrint, HeartHandshake, Heart, Trophy, FlaskConical, BookOpen, MapPin, BadgeCheck,
  Zap, Waves, Activity, Magnet, Flame, Sun, Stethoscope, Bone, Brain, Dumbbell, ShieldCheck, Target, Scissors,
};
export type IconName = keyof typeof map;

export default function Icon({ name, ...p }: { name: IconName | string } & LucideProps) {
  const C = map[name as IconName] ?? PawPrint;
  return <C strokeWidth={1.8} {...p} />;
}

/** Picks an icon from a title, so new services/technologies get a sensible icon without code changes. */
export function iconFor(title: string): IconName {
  const t = title.toLowerCase();
  if (t.includes("laser")) return "Sun";
  if (t.includes("ultrasound")) return "Waves";
  if (t.includes("tens") || t.includes("h-wave")) return "Zap";
  if (t.includes("pemf")) return "Magnet";
  if (t.includes("heat")) return "Flame";
  if (t.includes("operative") || t.includes("surgery")) return "Scissors";
  if (t.includes("neuro")) return "Brain";
  if (t.includes("arthritis") || t.includes("back")) return "Bone";
  if (t.includes("sport") || t.includes("performance")) return "Trophy";
  if (t.includes("pain")) return "Heart";
  if (t.includes("strength") || t.includes("mobility") || t.includes("asymmetry")) return "Dumbbell";
  if (t.includes("prevention")) return "ShieldCheck";
  if (t.includes("injury")) return "Activity";
  return "Stethoscope";
}
