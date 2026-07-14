import { airlineColor } from "@/lib/airline-color";

export function AirlineAvatar({ name, code, size = 36 }: { name: string; code: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{ backgroundColor: airlineColor(name), width: size, height: size, fontSize: size * 0.32 }}
    >
      {code}
    </span>
  );
}
