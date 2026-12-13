import { useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { CheckIcon, XIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const minYear = 2000;
const maxYear = new Date().getFullYear() + 1;

interface Props {
  value?: number;
  onValueChange: (v?: number) => void;
}

export default function YearFilter({ value, onValueChange }: Props) {
  const [inputValue, setInputValue] = useState(value);
  const input = useRef<HTMLInputElement | null>(null);
  const dirty = inputValue !== value;

  const updateValue = (e: ChangeEvent<HTMLInputElement>) =>
    setInputValue(
      Number.isNaN(e.target.valueAsNumber) &&
        !Number.isInteger(e.target.valueAsNumber)
        ? undefined
        : e.target.valueAsNumber,
    );

  const handleClick = (newValue?: number) => {
    if (!input.current) return; // skip
    if (newValue && !input.current.reportValidity()) return; // invalid
    onValueChange(newValue);
    setInputValue(newValue);
  };

  // useEffect(() => setInputValue(value), [value]);

  return (
    <InputGroup>
      <InputGroupInput
        type="number"
        placeholder="Year"
        value={inputValue ?? ""}
        min={minYear}
        max={maxYear}
        onChange={updateValue}
        className="no-stepper"
        ref={input}
      />

      <InputGroupAddon align="inline-end">
        {dirty && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => handleClick(inputValue)}
          >
            <CheckIcon />
          </Button>
        )}

        {!dirty && value && (
          <Button variant="ghost" size="icon-sm" onClick={() => handleClick()}>
            <XIcon />
          </Button>
        )}
      </InputGroupAddon>
    </InputGroup>
  );
}
