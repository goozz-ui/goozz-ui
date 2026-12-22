var e=`import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldControl, FieldLabel } from "@/components/ui/field";

export default function DatePickerRange() {
  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel>Days at the market</FieldLabel>
        <FieldControl><DatePicker mode="range" defaultSelected={{ from: new Date(2026, 11, 22), to: new Date(2026, 11, 25) }} placeholder="First and last day" /></FieldControl>
      </Field>
    </div>
  );
}
`;export{e as default};