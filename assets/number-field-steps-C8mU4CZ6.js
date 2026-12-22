var e=`import { Field, FieldControl, FieldLabel } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";

export default function NumberFieldSteps() {
  return (
    <div className="grid w-full gap-5 sm:grid-cols-3">
      <Field>
        <FieldLabel>Water, litres</FieldLabel>
        <FieldControl><NumberField defaultValue={1.5} min={0} max={10} step={0.25} /></FieldControl>
      </Field>
      <Field>
        <FieldLabel>Night, °C</FieldLabel>
        <FieldControl><NumberField defaultValue={-2} min={-20} max={45} /></FieldControl>
      </Field>
      <Field disabled>
        <FieldLabel>Hens</FieldLabel>
        <FieldControl><NumberField defaultValue={6} /></FieldControl>
      </Field>
    </div>
  );
}
`;export{e as default};