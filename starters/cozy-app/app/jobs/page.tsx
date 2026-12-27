"use client";
import { useState } from "react";
import { Board, moveCard, type BoardCard } from "@goozz-ui/ui";

const columns = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" },
];

const start: readonly BoardCard[] = [
  { id: "1", column: "todo", title: "Net the brassicas", description: "Pigeons have found them.", meta: "Bed 3" },
  { id: "2", column: "todo", title: "Turn the compost", meta: "Back fence" },
  { id: "3", column: "todo", title: "Order twine and labels", meta: "Shed" },
  { id: "4", column: "doing", title: "Sow peas", description: "Two short rows.", meta: "Bed 4" },
  { id: "5", column: "doing", title: "Fix the water butt tap", meta: "Greenhouse" },
  { id: "6", column: "done", title: "Mulch the garlic", meta: "Bed 2" },
];

export default function Jobs() {
  const [cards, setCards] = useState(start);
  return (
    <>
      <h1 className="text-3xl [font-family:var(--gz-font-family-display)]">Jobs</h1>
      <p className="mb-5 text-[var(--gz-text-muted)]">Drag a card, or use its Move button.</p>
      <Board
        columns={columns}
        cards={cards}
        onMove={(move) => {
          // Save the new order here.
          setCards((current) => moveCard(current, move));
        }}
      />
    </>
  );
}
