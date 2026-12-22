var e=`import { useState } from "react";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";

const crops: ComboboxOption[] = [
  { value: "rice", label: "Rice", group: "Fields", keywords: ["paddy"] },
  { value: "corn", label: "Corn", group: "Fields", keywords: ["maize"] },
  { value: "sweet-potato", label: "Sweet potato", group: "Fields" },
  { value: "peanut", label: "Peanut", group: "Fields" },
  { value: "luffa", label: "Luffa gourd", group: "Garden" },
  { value: "spinach", label: "Water spinach", group: "Garden", keywords: ["rau muống"] },
  { value: "jalapeno", label: "Jalapeño", group: "Garden", keywords: ["pepper"] },
  { value: "pumpkin", label: "Pumpkin (level 9)", group: "Garden", disabled: true },
];

export default function ComboboxDemo() {
  const [crop, setCrop] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel>Crop to plant</FieldLabel>
        <FieldControl><Combobox options={crops} value={crop} onValueChange={setCrop} placeholder="Type a crop" /></FieldControl>
        <FieldDescription>Try “maize”, or “jalapeno” without its accent.</FieldDescription>
      </Field>
    </div>
  );
}
`;export{e as default};