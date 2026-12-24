var e=`import * as React from "react";
import { unstable_OneTimePasswordField as OTP } from "radix-ui";
import { cn } from "@/lib/utils";

/** A short code, one cell for each character. Paste, SMS autofill and the keys are Radix's. Digits read left to right in any language. */
/* Radix reads \`dir\` for its keys and leaves it off the element, so the cells get the direction as a style. */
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
`;export{e as default};