var e=`/** What a collapsed trace says: how many steps are done, and the one to name (the running one, else the failed one). */
export function traceSummary<S extends { status: "pending" | "running" | "done" | "failed" }>(steps: readonly S[]) {
  return {
    done: steps.filter((s) => s.status === "done").length,
    total: steps.length,
    current: steps.find((s) => s.status === "running") ?? steps.find((s) => s.status === "failed"),
  };
}
`;export{e as default};