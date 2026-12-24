var e=`import { useEffect, useState } from "react";
import { FileUpload, FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

export default function FileUploadSingle() {
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState<string>();

  // One object URL at a time: the old one is revoked when the file changes, is removed, or the demo goes.
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => { URL.revokeObjectURL(url); setPreview(undefined); };
  }, [file]);

  return (
    <div className="grid w-full max-w-md gap-4">
      <FileUpload accept="image/*" label="Drop one picture here, or choose it" onFiles={([picked]) => setFile(picked)} />
      {file && (
        <FileUploadList>
          <FileUploadItem name={file.name} preview={preview} size={file.size} onRemove={() => setFile(undefined)} />
        </FileUploadList>
      )}
    </div>
  );
}
`;export{e as default};