var e=`import { useState } from "react";
import { Rating } from "@/components/ui/rating";

export default function RatingDemo() {
  const [score, setScore] = useState(0);
  return (
    <div className="grid justify-items-center gap-2">
      <Rating aria-label="Rate the pumpkin soup" value={score} onValueChange={setScore} />
      <span className="gz-hint">{score ? \`You gave it \${score} of 5.\` : "Pick a star."}</span>
    </div>
  );
}
`;export{e as default};