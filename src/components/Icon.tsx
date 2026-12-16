import { ClipboardList, Car, PawPrint, HeartHandshake, Heart, Trophy, FlaskConical, BookOpen, MapPin, BadgeCheck, type LucideProps } from "lucide-react";

const map = { ClipboardList, Car, PawPrint, HeartHandshake, Heart, Trophy, FlaskConical, BookOpen, MapPin, BadgeCheck };
export type IconName = keyof typeof map;

export default function Icon({ name, ...p }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.8} {...p} />;
}
