var e=`import { useState } from "react";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";
import { TagInput } from "@/components/ui/tag-input";

export default function TagInputDemo() {
  const [tags, setTags] = useState(["rice", "terrace", "needs water"]);
  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel>Labels of this field</FieldLabel>
        <FieldControl><TagInput value={tags} onValueChange={setTags} maxTags={6} placeholder="Add a label" /></FieldControl>
        <FieldDescription>Enter or a comma adds one. {tags.length} of 6 used.</FieldDescription>
      </Field>
    </div>
  );
}
`;export{e as default};