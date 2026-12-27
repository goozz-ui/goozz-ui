var e=`import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Board, type BoardCard } from "@/components/ui/board";
import { moveCard } from "@/lib/board";

const columns = [{ id: "todo", title: "To do" }, { id: "doing", title: "Doing" }, { id: "done", title: "Done" }];
const sample: BoardCard[] = [
  { id: "seeds", column: "todo", title: "Order seeds", description: "Sample task: rice and two kinds of beans.", meta: <Badge variant="outline">Sample</Badge> },
  { id: "fence", column: "todo", title: "Mend the fence" },
  { id: "water", column: "doing", title: "Water the terrace", description: "The upper rows first." },
];

export default function BoardDemo() {
  const [cards, setCards] = useState<readonly BoardCard[]>(sample);
  return <Board className="w-full" columns={columns} cards={cards} onMove={(move) => setCards((now) => moveCard(now, move))} />;
}
`;export{e as default};