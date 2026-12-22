var e=`import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";

export default function DatePickerDemo() {
  const [day, setDay] = useState<Date | undefined>();
  const today = new Date(new Date().toDateString());
  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel>Sowing day</FieldLabel>
        <FieldControl><DatePicker selected={day} onSelect={setDay} disabledDays={(d) => d < today} /></FieldControl>
        <FieldDescription>Days that have passed are off.</FieldDescription>
      </Field>
    </div>
  );
}
`;export{e as default};