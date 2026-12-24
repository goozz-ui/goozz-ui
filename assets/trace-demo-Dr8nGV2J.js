var e=`import { Trace } from "@/components/ui/trace";

export default function TraceDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Trace
        title="Checking the field"
        defaultOpen
        steps={[
          { id: "water", label: "Read the water gauges", status: "done", time: "2 s" },
          { id: "sky", label: "Look at the weather", status: "running", detail: "Clouds from the east, no rain before dusk." },
          { id: "plan", label: "Plan the gate", status: "pending" },
        ]}
      />
      <Trace
        title="Send the harvest to market"
        steps={[
          { id: "pack", label: "Pack 40 sacks", status: "done", time: "8 s" },
          { id: "cart", label: "Load the cart", status: "failed", detail: "The left wheel is broken. Fix it and try again." },
          { id: "road", label: "Drive to town", status: "pending" },
        ]}
      />
      <Trace title="Morning chores" steps={[{ id: "ducks", label: "Feed the ducks", status: "done" }, { id: "gate", label: "Close the gate", status: "done" }]} />
      <Trace title="Evening chores" steps={[]} />
    </div>
  );
}
`;export{e as default};