var e=`import { useState } from "react";
import { Composer } from "@/components/ui/composer";
import { Field, FieldControl, FieldError, FieldLabel } from "@/components/ui/field";
import { FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

export default function ComposerDemo() {
  const [files, setFiles] = useState<File[]>([]);
  const [sent, setSent] = useState("");
  const [note, setNote] = useState("Meet at the old mill at dawn, and bring the long rope.");
  return (
    <div className="grid w-full max-w-md gap-6">
      <div className="grid gap-2">
        <Composer
          placeholder="Write to Mi"
          onAttach={(added) => setFiles((all) => [...all, ...added])}
          canSend={files.length > 0}
          attachments={files.length > 0 && (
            <FileUploadList>
              {files.map((f, i) => <FileUploadItem key={\`\${f.name}-\${i}\`} name={f.name} size={f.size} onRemove={() => setFiles((all) => all.filter((_, n) => n !== i))} />)}
            </FileUploadList>
          )}
          onSend={(text) => { setSent(text || \`\${files.length} file(s)\`); setFiles([]); }}
        />
        <p className="gz-hint" role="status">{sent ? \`Sent: \${sent}\` : "Enter sends, Shift+Enter starts a new line."}</p>
      </div>
      <Field>
        <FieldLabel>Note for the village board</FieldLabel>
        <FieldControl><Composer value={note} onValueChange={setNote} onSend={() => setNote("")} /></FieldControl>
        <FieldError>{note.length > 40 && \`Keep it under 40 characters: it has \${note.length}.\`}</FieldError>
      </Field>
      <Composer disabled placeholder="Mi is away until harvest" onSend={() => {}} labels={{ message: "Message, closed" }} />
    </div>
  );
}
`;export{e as default};