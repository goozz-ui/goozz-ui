var e=`import { Rating } from "@/components/ui/rating";

const dishes = [["Pumpkin soup", 4.6, 128], ["Sticky rice", 3.5, 41], ["Pickled luffa", 2.2, 9]] as const;

export default function RatingAverage() {
  return (
    <ul className="m-0 grid w-full max-w-sm list-none gap-3 p-0">
      {dishes.map(([dish, score, votes]) => (
        <li key={dish} className="flex flex-wrap items-center justify-between gap-x-4">
          <span>{dish}</span>
          <span className="flex items-center gap-2"><Rating readOnly aria-label={dish} value={score} style={{ "--star": "20px" } as React.CSSProperties} /><span className="gz-hint w-20 tabular-nums">{score} ({votes})</span></span>
        </li>
      ))}
    </ul>
  );
}
`;export{e as default};