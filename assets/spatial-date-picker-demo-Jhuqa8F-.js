var e=`import * as React from "react";
import { SpatialDatePicker, SpatialFormField } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialDatePickerDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [day, setDay] = React.useState<Date | undefined>();
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`Sowing day: \${day ? day.toDateString() : "none"}\`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Sowing day" description="Sundays are off." disabled={disabled} position={[0, 0.5, 0.03]}>
        <SpatialDatePicker id="demo-day" label="Sowing day" selected={day} onSelect={setDay} disabledDays={(d) => d.getDay() === 0} />
      </SpatialFormField>
      <SpatialDatePicker id="demo-range" label="Harvest week" mode="range" placeholder="Pick the harvest week" disabled={disabled} position={[0, 0.08, 0.03]} />
    </SpatialDemoFrame>
  );
}
`;export{e as default};