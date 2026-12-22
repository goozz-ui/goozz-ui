var e=`import * as React from "react";

const noStore = () => () => {};

/** The locale to format with. The server does not know the reader's language: English until hydration, then the browser's, so the two renders agree. */
export function useLocale(locale?: string) {
  const hydrated = React.useSyncExternalStore(noStore, () => true, () => false);
  return locale ?? (hydrated ? undefined : "en");
}
`;export{e as default};