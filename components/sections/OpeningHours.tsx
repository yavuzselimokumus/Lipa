import { restaurant } from "@/lib/restaurant";
import { cn } from "@/lib/cn";

const DAY_TR: Record<string, string> = {
  Monday: "Pazartesi",
  Tuesday: "Salı",
  Wednesday: "Çarşamba",
  Thursday: "Perşembe",
  Friday: "Cuma",
  Saturday: "Cumartesi",
  Sunday: "Pazar",
};

export function OpeningHours({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div>
      <ul className="divide-y divide-line/70">
        {restaurant.hours.map((entry) => (
          <li
            key={entry.day}
            className={cn(
              "flex items-center justify-between py-2.5 text-sm",
              tone === "dark" ? "text-cream/85" : "text-ink/75"
            )}
          >
            <span className="font-medium">{DAY_TR[entry.day] ?? entry.day}</span>
            <span className="tabular-nums">
              {entry.open}–{entry.close}
            </span>
          </li>
        ))}
      </ul>
      {restaurant.hoursArePlaceholder && (
        <p
          className={cn(
            "mt-3 text-xs italic",
            tone === "dark" ? "text-cream/45" : "text-ink/40"
          )}
        >
          Gösterilen saatler geçicidir — restoran tarafından onaylanacaktır.
        </p>
      )}
    </div>
  );
}
