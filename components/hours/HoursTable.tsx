import { formatTime } from "@/lib/format";
import { DAY_KEYS, DAY_LABELS, getZonedParts } from "@/lib/hours";
import { cn } from "@/lib/utils";
import type { OpeningHours } from "@/types";

export function HoursTable({
  hours,
  now,
  showExceptions = false,
  inverted = false,
}: {
  hours: OpeningHours;
  now: Date;
  showExceptions?: boolean;
  inverted?: boolean;
}) {
  const here = getZonedParts(now);

  return (
    <div>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Opening hours</caption>
        <tbody>
          {DAY_KEYS.map((day) => {
            const slot = hours.weekly[day];
            const isToday = day === here.day;
            return (
              <tr
                key={day}
                className={cn(
                  "border-b border-line",
                  isToday && (inverted ? "bg-white/10 font-semibold" : "bg-primary/5 font-semibold"),
                )}
              >
                <th scope="row" className="px-3 py-3">
                  {DAY_LABELS[day]}
                  {isToday ? (
                    <span
                      className={cn(
                        "ml-2 text-xs font-bold",
                        inverted ? "rounded bg-white/20 px-1.5 py-0.5 text-white" : "text-secondary",
                      )}
                    >
                      Today
                    </span>
                  ) : null}
                </th>
                <td className="px-3 py-3">
                  {slot ? `${formatTime(slot.open)} – ${formatTime(slot.close)}` : "Closed"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {showExceptions && hours.exceptions && hours.exceptions.length > 0 ? (
        <ul className="mt-4 space-y-2 text-sm">
          {hours.exceptions.map((item) => (
            <li key={item.date}>
              <span className="font-semibold">{item.date}</span>
              {item.label ? ` · ${item.label}` : ""}:{" "}
              {item.hours ? `${formatTime(item.hours.open)} – ${formatTime(item.hours.close)}` : "Closed"}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
