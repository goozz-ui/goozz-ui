// Only what the starters use of Next.js: the repo has no `next` dependency. A project created from a starter has the real types.
declare module "next" {
  export type Metadata = { title?: string; description?: string };
}
declare module "next/link" {
  const Link: import("react").FC<import("react").ComponentProps<"a"> & { href: string }>;
  export default Link;
}
declare module "next/navigation" {
  export function usePathname(): string;
}
