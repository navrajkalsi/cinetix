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
import { today } from "@/constants";

interface Props {
  value?: number;
  years: number[];
  onValueChange: (value?: number) => void;
}

export default function YearFilter({ value, years, onValueChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Select
      itemToStringLabel={(y: number) => y.toString()}
      itemToStringValue={(y: number) => y.toString()}
      isItemEqualToValue={(i, v) => i === v}
      onValueChange={(v) => onValueChange(v ?? undefined)}
      value={value ?? null}
      open={open}
      onOpenChange={setOpen}
      highlightItemOnHover
    >
      <SelectTrigger
        className={cn("w-full", open && "border-ring ring-2 ring-primary/20")}
      >
        <SelectValue placeholder="Year" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectItem value={undefined} className="text-muted-foreground">
            Year
          </SelectItem>
          {years.map((year) => (
            <SelectItem key={year} value={year}>
              {year === today.getFullYear() ? year + " & upcoming" : year}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
