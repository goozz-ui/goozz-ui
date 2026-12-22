var e=`import { Combobox } from "@/components/ui/combobox";
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const crops = [{ value: "rice", label: "Rice" }, { value: "corn", label: "Corn" }, { value: "luffa", label: "Luffa gourd" }];

export default function FieldControls() {
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel>Season</FieldLabel>
        <Select defaultValue="spring">
          <FieldControl><SelectTrigger><SelectValue /></SelectTrigger></FieldControl>
          <SelectContent><SelectItem value="spring">Spring</SelectItem><SelectItem value="autumn">Autumn</SelectItem></SelectContent>
        </Select>
      </Field>
      <Field>
        <FieldLabel>Crop</FieldLabel>
        <FieldControl><Combobox options={crops} defaultValue="rice" /></FieldControl>
      </Field>
      <Field invalid>
        <FieldLabel>Plots</FieldLabel>
        <FieldControl><NumberField defaultValue={14} min={1} max={40} /></FieldControl>
        <FieldError>Only 12 plots are free.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Note for the farmhand</FieldLabel>
        <FieldControl><Textarea defaultValue="Water at dawn." /></FieldControl>
        <FieldDescription>Opens at level 9.</FieldDescription>
      </Field>
    </div>
  );
}
`;export{e as default};