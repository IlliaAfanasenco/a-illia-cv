import { useId } from "react";

export interface RangeSettings {
  min: number;
  max: number;
  step: number;
  initial: number;
}

interface RangeFieldProps {
  label: string;
  /** Formatted value, shown next to the label and read by screen readers. */
  display: string;
  value: number;
  range: RangeSettings;
  onChange: (value: number) => void;
}

export function RangeField({ label, display, value, range, onChange }: RangeFieldProps) {
  const id = useId();

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-muted">
          {label}
        </label>
        <span aria-hidden="true" className="font-display tabular-nums">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-accent"
      />
    </div>
  );
}
