import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export const TOPIC_OPTIONS = [
  "Parsha",
  "Gemara",
  "Halacha",
  "Mussar",
  "Machshava",
  "Emuna",
  "Eretz Yisrael",
  "Kabbalah",
  "Tanach",
  "Tefilla",
  "Other",
];

interface TopicsMultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

export function TopicsMultiSelect({
  value,
  onChange,
  placeholder = "Select topics...",
}: TopicsMultiSelectProps) {
  const [open, setOpen] = useState(false);

  function toggle(topic: string) {
    if (value.includes(topic)) {
      onChange(value.filter((t) => t !== topic));
    } else {
      onChange([...value, topic]);
    }
  }

  const displayLabel =
    value.length === 0
      ? placeholder
      : value.length <= 3
      ? value.join(", ")
      : `${value.slice(0, 3).join(", ")} +${value.length - 3} more`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-testid="topics-select-trigger"
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
            "hover:bg-accent/30 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            "transition-colors",
            value.length === 0 ? "text-muted-foreground" : "text-foreground"
          )}
        >
          <span className="truncate text-left">{displayLabel}</span>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-2" align="start">
        <div className="space-y-1">
          {TOPIC_OPTIONS.map((topic) => {
            const checked = value.includes(topic);
            return (
              <label
                key={topic}
                data-testid={`topic-option-${topic.toLowerCase()}`}
                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent transition-colors"
                onClick={() => toggle(topic)}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggle(topic)}
                  className="pointer-events-none"
                />
                <span className={checked ? "text-foreground font-medium" : "text-foreground"}>
                  {topic}
                </span>
                {checked && <Check className="ml-auto h-3.5 w-3.5 text-primary" />}
              </label>
            );
          })}
        </div>
        {value.length > 0 && (
          <div className="mt-2 border-t pt-2">
            <button
              type="button"
              onClick={() => onChange([])}
              className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
            >
              Clear all
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
