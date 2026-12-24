# Input OTP

A one-time code in separate cells, with paste and SMS autofill.

Docs: https://www.goozz.io/docs/components/input-otp/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/input-otp`

### Usage

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

<InputOTP aria-label="Code" name="code" autoSubmit onAutoSubmit={check}>
  <InputOTPGroup>
    <InputOTPSlot />
    <InputOTPSlot />
    <InputOTPSlot />
    <InputOTPSlot />
  </InputOTPGroup>
</InputOTP>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value / defaultValue | `string` | – | The code so far. |
| onValueChange / onAutoSubmit | `(value: string) => void` | – | Each change, and the full code when autoSubmit is set. |
| validationType | `"numeric" \| "alpha" \| "alphanumeric" \| "none"` | – | Which characters it takes. Default numeric. |
| type / name | `"text" \| "password" / string` | – | Hide the characters; name the value the form sends. |
| aria-invalid | `InputOTPSlot prop` | – | Marks the cells of a wrong code. Say why in text too. |

Built on Radix OneTimePasswordField, which Radix still exports as unstable_.

Give the whole field a name with aria-label. Each cell is read as Character 1 of 6.

The cells read left to right also on a right to left page.

### Example

```tsx
import { useState } from "react";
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
```

### Source (components/ui/input-otp.tsx)

```tsx
import * as React from "react";
import { unstable_OneTimePasswordField as OTP } from "radix-ui";
import { cn } from "@/lib/utils";

/** A short code, one cell for each character. Paste, SMS autofill and the keys are Radix's. Digits read left to right in any language. */
/* Radix reads `dir` for its keys and leaves it off the element, so the cells get the direction as a style. */
function InputOTP({ className, children, dir = "ltr", style, ...props }: React.ComponentProps<typeof OTP.Root>) {
  return (
    <OTP.Root data-slot="input-otp" className={cn("gz-otp", className)} dir={dir} style={{ direction: dir, ...style }} {...props}>
      {children}
      <OTP.HiddenInput />
    </OTP.Root>
  );
}
function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-otp-group" className={cn("gz-otp__group", className)} {...props} />;
}
function InputOTPSeparator({ className, children = "–", ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-otp-separator" role="separator" className={cn("gz-otp__separator", className)} {...props}>{children}</div>;
}
/** One cell. Its accessible name is "Character 2 of 6". */
function InputOTPSlot({ className, ...props }: React.ComponentProps<typeof OTP.Input>) {
  return <OTP.Input data-slot="input-otp-slot" className={cn("gz-input gz-otp__slot", className)} {...props} />;
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
```

npm: `import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
