var e=`import * as React from "react";

/** Value held by the caller when \`value\` is given, by the component otherwise. \`onChange\` is called on every change. */
export function useControllable<V>(value: V | undefined, defaultValue: V, onChange?: (v: V) => void) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as V) : inner;
  const set = React.useCallback((next: V) => {
    if (!controlled) setInner(next);
    onChange?.(next);
  }, [controlled, onChange]);
  return [current, set] as const;
}
`;export{e as default};