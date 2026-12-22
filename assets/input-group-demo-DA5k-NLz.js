var e=`import { useState } from "react";
import { Eye, EyeOff, Search, X } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldControl, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function InputGroupDemo() {
  const [query, setQuery] = useState("Luffa");
  const [price, setPrice] = useState("12");
  const [shown, setShown] = useState(false);
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel>Find a crop</FieldLabel>
        <InputGroup>
          <InputGroupAddon aria-hidden><Search tint={false} /></InputGroupAddon>
          <FieldControl><InputGroupInput type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rice, corn…" /></FieldControl>
          {query && <Button variant="ghost" size="icon-sm" aria-label="Clear" onClick={() => setQuery("")}><X tint={false} /></Button>}
        </InputGroup>
      </Field>
      <Field invalid={Number(price) > 10}>
        <FieldLabel>Price of a sack</FieldLabel>
        <InputGroup>
          <FieldControl><InputGroupInput inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} /></FieldControl>
          <InputGroupAddon>coins / kg</InputGroupAddon>
        </InputGroup>
        {Number(price) > 10 && <FieldError>The market pays 10 coins at most.</FieldError>}
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <InputGroup>
          <FieldControl><InputGroupInput type={shown ? "text" : "password"} defaultValue="water-at-dawn" autoComplete="off" /></FieldControl>
          <Button variant="ghost" size="icon-sm" aria-label="Show password" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? <EyeOff tint={false} /> : <Eye tint={false} />}</Button>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Your village link</FieldLabel>
        <InputGroup>
          <InputGroupAddon>goozz.io/</InputGroupAddon>
          <FieldControl><InputGroupInput readOnly value="cloudvale" /></FieldControl>
          <CopyButton variant="ghost" value="goozz.io/cloudvale" />
        </InputGroup>
      </Field>
    </div>
  );
}
`;export{e as default};