var e=`import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";

const slots = (n: number, invalid?: boolean) => Array.from({ length: n }, (_, i) => <InputOTPSlot key={i} aria-invalid={invalid || undefined} />);

export default function InputOTPDemo() {
  const [code, setCode] = useState("");
  const full = code.length === 6;
  const wrong = full && code !== "246810";
  return (
    <div className="grid justify-items-center gap-6">
      <div className="grid justify-items-center gap-2">
        <span className="gz-label">Code from your message</span>
        <InputOTP aria-label="Code from your message" name="code" value={code} onValueChange={setCode}>
          <InputOTPGroup>{slots(3, wrong)}</InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>{slots(3, wrong)}</InputOTPGroup>
        </InputOTP>
        <p role="status" className={wrong ? "gz-hint gz-hint--error m-0" : "gz-hint m-0"}>
          {wrong ? "That code does not match. Check the message and try again." : full ? "The barn is open." : "Try 246810."}
        </p>
      </div>
      <div className="grid justify-items-center gap-2">
        <span className="gz-label">Last season's code</span>
        <InputOTP aria-label="Last season's code" defaultValue="7Q2K" validationType="alphanumeric" disabled>
          <InputOTPGroup>{slots(4)}</InputOTPGroup>
        </InputOTP>
      </div>
    </div>
  );
}
`;export{e as default};