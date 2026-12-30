import { useState, type Ref } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import type { ControllerFieldState } from "react-hook-form";
import type { Format } from "@/features/formats/types";
import { cn } from "@/lib/utils";

// props that react hook form requires to communicate with this input
// taken from:  https://react-hook-form.com/docs/usecontroller/controller
interface Props {
  // this component does not use the FormatCreate model as no creation is possible therefore we can
  // directly use the id, instead of wasting a request server.
  onChange: (value?: Format) => void;
  onBlur: () => void;
  // current selected, if any
  value?: Format;
  list: Format[];
  disabled?: boolean;
  name: string;
  ref: Ref<HTMLInputElement>;
  fieldState: ControllerFieldState;
}

export default function FormatSelect({
  onChange,
  onBlur,
  value,
  list: formats,
  disabled,
  name,
  ref,
  fieldState,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Field data-invalid={fieldState.invalid} className="col-span-full">
      <FieldLabel htmlFor="format-select">
        Format<span className="text-destructive">*</span>
      </FieldLabel>

      <Select
        id="format-select"
        itemToStringLabel={(f: Format) => f.name}
        itemToStringValue={(f: Format) => f.id.toString()}
        isItemEqualToValue={(i, v) => i.id === v.id}
        onValueChange={(v) => onChange(v ?? undefined)} // rhf
        disabled={disabled} // from rhf
        inputRef={ref}
        highlightItemOnHover
        name={name}
        value={value ?? null}
        onOpenChange={setOpen}
      >
        <SelectTrigger
          onBlur={onBlur} // rhf
          aria-invalid={fieldState.invalid}
          className={cn(open && "border-ring ring-2 ring-primary/20")}
        >
          <SelectValue placeholder="IMAX" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup className="max-h-60 overflow-y-auto">
            {formats.map((format) => (
              <SelectItem key={format.id} value={format}>
                {format.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {fieldState.error && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
