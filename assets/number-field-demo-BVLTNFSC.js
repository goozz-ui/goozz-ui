var e=`import { useState } from "react";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";

export default function NumberFieldDemo() {
  const [sacks, setSacks] = useState<number | null>(3);
  return (
    <div className="w-full max-w-60">
      <Field>
        <FieldLabel>Sacks of rice</FieldLabel>
        <FieldControl><NumberField value={sacks} onValueChange={setSacks} min={0} max={99} /></FieldControl>
        <FieldDescription>{sacks ? \`\${sacks * 40} coins at the market.\` : "Nothing to sell yet."}</FieldDescription>
      </Field>
    </div>
  );
}
`;export{e as default};