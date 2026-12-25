var e=`import { KeyHint } from "@/components/ui/key-hint";

export default function Demo() {
  return (
    <dl className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-3 text-sm">
      <dt className="flex gap-1">{["KeyW", "KeyA", "KeyS", "KeyD"].map((code) => <KeyHint key={code} code={code} />)}</dt><dd className="m-0">Walk</dd>
      <dt><KeyHint code="ShiftLeft" /></dt><dd className="m-0">Run</dd>
      <dt><KeyHint code="Mouse2" /></dt><dd className="m-0">Aim</dd>
      <dt className="flex items-center gap-1"><KeyHint code="Pad2" /> <span className="text-[var(--gz-text-muted)]">or</span> <KeyHint code="Pad7" /></dt><dd className="m-0">Use, on a gamepad</dd>
    </dl>
  );
}
`;export{e as default};