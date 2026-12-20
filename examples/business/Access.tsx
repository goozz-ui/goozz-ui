"use client";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, GoozzProvider, Input, Label, Stack } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";

const schema = z.object({
  email: z.string().trim().email("Enter a work email"),
  workspace: z.string().trim().min(2, "Enter a workspace name").max(60).optional(),
});
type Fields = z.infer<typeof schema>;

// The host chooses the onboarding step only after verifying the sign-in link.
export function Access({ step, submit }: {
  step: "sign-in" | "onboarding";
  submit: (fields: Fields) => Promise<void>;
}) {
  const id = useId();
  const { register, handleSubmit, setError, clearErrors, formState: {
    errors, isSubmitting, isSubmitSuccessful,
  }} = useForm<Fields>({ resolver: zodResolver(schema), shouldUnregister: true });
  const onboarding = step === "onboarding";
  return <GoozzProvider material="business">
    <form noValidate onSubmit={handleSubmit(async fields => {
      clearErrors("root");
      try { await submit(fields); }
      catch { setError("root", { message:"Could not submit. Please try again." }); }
    })}>
      <Stack>
        <Label htmlFor={id}>Work email</Label>
        <Input id={id} type="email" autoComplete="email" required {...register("email")}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? id+"-error" : undefined}/>
        {errors.email && <span id={id+"-error"} role="alert">{errors.email.message}</span>}
        {onboarding && <>
          <Label htmlFor={id+"-workspace"}>Workspace name</Label>
          <Input id={id+"-workspace"} required maxLength={60} {...register("workspace")}
            aria-invalid={!!errors.workspace} aria-describedby={errors.workspace ? id+"-name-error" : undefined}/>
          {errors.workspace && <span id={id+"-name-error"} role="alert">{errors.workspace.message}</span>}
        </>}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : onboarding ? "Create workspace" : "Send sign-in link"}
        </Button>
        {errors.root && <span role="alert">{errors.root.message}</span>}
        <output>{isSubmitSuccessful && (onboarding ? "Workspace created" : "Check your inbox")}</output>
      </Stack>
    </form>
  </GoozzProvider>;
}
