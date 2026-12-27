# Board

Columns of cards. Drag a card with the mouse, or open its Move menu with the keyboard or a finger.

Docs: https://www.goozz.io/docs/components/board/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/board`

### Usage

```tsx
import { Board } from "@/components/ui/board"
import { moveCard } from "@/lib/board"

<Board columns={columns} cards={cards} onMove={(move) => setCards((now) => moveCard(now, move))} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| columns | `{ id, title }[]` | – | The columns, in order. |
| cards | `{ id, column, title, description?, meta? }[]` | – | The cards. Their order in a column is their order in the array. |
| onMove | `(move: { id, from, to, index }) => void` | – | A card was moved. index counts the target's cards without the moved one. Without it the board is read-only. |
| moveCard(cards, move) | `cards` | – | A new array with the move applied; the same array when nothing changes. |
| labels | `Partial<BoardLabels>` | – | board, move, up, down, moveTo, moved and empty. |

The board is controlled: apply onMove to your cards, or the card stays where it was.

A card whose column matches no column is not shown.

Native drag does not work with a finger; the Move menu does.

### Example

```tsx
import { useState } from "react";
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
```

### Source (components/ui/board.tsx)

```tsx
import * as React from "react";
import { Ellipsis } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { moveCard } from "@/lib/board";
import { Button } from "./button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu";

export type BoardColumn = { id: string; title: string };
export type BoardCard = { id: string; column: string; title: string; description?: React.ReactNode; meta?: React.ReactNode };
/** `index` is counted among the target column's cards without the moved one. */
export type BoardMove = { id: string; from: string; to: string; index: number };
export type BoardLabels = {
  board: string;
  move: (card: string) => string;
  up: string;
  down: string;
  moveTo: (column: string) => string;
  moved: (card: string, column: string, position: number, total: number) => string;
  empty: string;
};
export const DEFAULT_BOARD_LABELS: BoardLabels = {
  board: "Board",
  move: (card) => `Move ${card}`,
  up: "Move up",
  down: "Move down",
  moveTo: (column) => `Move to ${column}`,
  moved: (card, column, position, total) => `${card} moved to ${column}, ${position} of ${total}`,
  empty: "No cards",
};
export type BoardProps = Omit<React.ComponentProps<"div">, "children"> & {
  columns: readonly BoardColumn[];
  /** The order in a column is the order in this array. */
  cards: readonly BoardCard[];
  /** Apply it to `cards` (see `moveCard`). Without it the board is read-only. */
  onMove?: (move: BoardMove) => void;
  labels?: Partial<BoardLabels>;
};

/** Cards in columns. A card moves by dragging it, or from its Move menu (keyboard and touch). */
const Board = React.forwardRef<HTMLDivElement, Omit<BoardProps, "ref">>(function Board(
  { columns, cards, onMove, labels, className, ...props }, ref,
) {
  const L = { ...DEFAULT_BOARD_LABELS, ...labels };
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!, []);
  const dragged = React.useRef<string | null>(null);
  const pending = React.useRef<BoardMove & { title: string } | null>(null);
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [over, setOver] = React.useState<{ column: string; index: number } | null>(null);
  const [said, setSaid] = React.useState("");

  // a moved card is a new element in its new column: give it the focus back and say where it went
  React.useEffect(() => {
    const move = pending.current;
    if (!move) return;
    pending.current = null;
    const column = cards.filter((c) => c.column === move.to);
    if (column.findIndex((c) => c.id === move.id) !== move.index) return; // the caller did not apply it
    Array.from(root.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []).find((el) => el.dataset.card === move.id)?.querySelector<HTMLElement>(".gz-board__move")?.focus();
    setSaid(L.moved(move.title, columns.find((c) => c.id === move.to)?.title ?? move.to, move.index + 1, column.length));
  }, [cards]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (card: BoardCard, to: string, index: number) => {
    if (moveCard(cards, { id: card.id, to, index }) === cards) return;
    const next = { id: card.id, from: card.column, to, index };
    pending.current = { ...next, title: card.title };
    onMove?.(next);
  };
  /** Where a drop at height `y` lands: after every other card whose middle is above it. */
  const indexAt = (column: HTMLElement, y: number) =>
    Array.from(column.querySelectorAll<HTMLElement>("[data-card]")).filter((el) => {
      const box = el.getBoundingClientRect();
      return el.dataset.card !== dragged.current && box.top + box.height / 2 < y;
    }).length;
  const end = () => { dragged.current = null; setDragging(null); setOver(null); };

  return (
    <div ref={root} role="region" aria-label={L.board} tabIndex={0} data-slot="board" className={cn("gz-board", className)} {...props}>
      {columns.map((column, c) => {
        const own = cards.filter((card) => card.column === column.id);
        const others = own.filter((card) => card.id !== dragging);
        const target = over?.column === column.id ? over.index : -1;
        const drop = <li key="drop" className="gz-board__drop" aria-hidden />;
        return (
          <section
            key={column.id}
            className="gz-board__column"
            data-over={target >= 0 || undefined}
            aria-labelledby={`${id}-${c}`}
            onDragOver={(e) => {
              if (!dragged.current) return; // a file, or a card of another board
              e.preventDefault();
              const index = indexAt(e.currentTarget, e.clientY);
              if (over?.column !== column.id || over.index !== index) setOver({ column: column.id, index });
            }}
            onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(null); }}
            onDrop={(e) => {
              const card = cards.find((item) => item.id === dragged.current);
              if (!card || e.dataTransfer.getData("text/plain") !== card.id) return;
              e.preventDefault();
              move(card, column.id, indexAt(e.currentTarget, e.clientY));
              end(); // the dragged element may be gone by now, and then it gets no dragend
            }}
          >
            <h3 className="gz-board__heading" id={`${id}-${c}`}>
              <span>{column.title}</span> <span className="gz-board__count">{own.length}</span>
            </h3>
            <ul className="gz-board__list">
              {own.map((card, i) => (
                <React.Fragment key={card.id}>
                  {others[target] === card && drop}
                  <li
                    className="gz-card gz-board__card"
                    data-card={card.id}
                    data-dragging={dragging === card.id || undefined}
                    draggable={onMove ? true : undefined}
                    onDragStart={onMove && ((e) => {
                      e.dataTransfer.setData("text/plain", card.id); // Firefox starts no drag without data
                      e.dataTransfer.effectAllowed = "move";
                      dragged.current = card.id;
                      setDragging(card.id);
                    })}
                    onDragEnd={end}
                  >
                    <div className="gz-board__top">
                      <p className="gz-board__title">{card.title}</p>
                      {onMove && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="gz-board__move" aria-label={L.move(card.title)}><Ellipsis tint={false} strokeWidth={3.2} /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem disabled={i === 0} onSelect={() => move(card, column.id, i - 1)}>{L.up}</DropdownMenuItem>
                            <DropdownMenuItem disabled={i === own.length - 1} onSelect={() => move(card, column.id, i + 1)}>{L.down}</DropdownMenuItem>
                            {columns.length > 1 && <DropdownMenuSeparator />}
                            {columns.filter((to) => to.id !== column.id).map((to) => (
                              <DropdownMenuItem key={to.id} onSelect={() => move(card, to.id, cards.filter((item) => item.column === to.id).length)}>{L.moveTo(to.title)}</DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    {card.description && <div className="gz-board__description">{card.description}</div>}
                    {card.meta && <div className="gz-board__meta">{card.meta}</div>}
                  </li>
                </React.Fragment>
              ))}
              {target >= 0 && target >= others.length && drop}
              {!own.length && <li className="gz-board__empty">{L.empty}</li>}
            </ul>
          </section>
        );
      })}
      <div aria-live="polite" className="gz-sr-only">{said}</div>
    </div>
  );
});

export { Board };
```

npm: `import { Board, DEFAULT_BOARD_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { BoardColumn, BoardCard, BoardMove } from "@goozz-ui/ui"`
