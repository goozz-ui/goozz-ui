var e=`import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldDemo() {
  const [error, setError] = useState("");
  return (
    <form
      noValidate
      className="grid w-full max-w-sm gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("village")).trim();
        setError(!name ? "Give the village a name." : name.length > 12 ? \`\${name.length} letters is too long. Keep it to 12.\` : "");
      }}
    >
      <Field required>
        <FieldLabel>Village name</FieldLabel>
        <FieldControl><Input name="village" placeholder="Cloudvale" /></FieldControl>
        <FieldDescription>Up to 12 letters, on the sign at the gate.</FieldDescription>
        <FieldError>{error}</FieldError>
      </Field>
      <Button type="submit" className="justify-self-start">Save the name</Button>
    </form>
  );
}
`;export{e as default};