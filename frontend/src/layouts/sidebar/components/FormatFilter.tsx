import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { cn } from "cn";
import type { Format } from "@/features/formats/types";

interface Props {
  value?: Format;
  formats: Format[];
  onValueChange: (value?: Format) => void;
}

export default function FormatFilter({ value, formats, onValueChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Select
      id="format-select"
      itemToStringLabel={(f: Format) => f.name}
      itemToStringValue={(f: Format) => f.id.toString()}
      isItemEqualToValue={(i, v) => i.id === v.id}
      onValueChange={(v) => onValueChange(v ?? undefined)}
      value={value ?? null}
      open={open}
      onOpenChange={setOpen}
      highlightItemOnHover
    >
      <SelectTrigger
        className={cn("w-full", open && "border-ring ring-2 ring-primary/20")}
      >
        <SelectValue placeholder="Format" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectItem value={undefined} className="text-muted-foreground">
            Format
          </SelectItem>
          {formats.map((format) => (
            <SelectItem key={format.id} value={format}>
              {format.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
