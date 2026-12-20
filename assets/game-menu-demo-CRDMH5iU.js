var e=`import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GameMenu, type GameMenuItem, type GameSetting } from "@/components/ui/game-menu";
import { Grain, Sun, Tools } from "../art";

const icon = (A: typeof Sun) => <A width="100%" height="100%" />;

const ITEMS: GameMenuItem[] = [
  { id: "resume", label: "Resume", icon: icon(Sun) },
  { id: "settings", label: "Settings", icon: icon(Tools) },
  { id: "save", label: "Save game", icon: icon(Grain), hint: "Last saved 2 min ago" },
  { id: "quit", label: "Quit to title", destructive: true, confirm: "Quit without saving?" },
];

const SETTINGS: GameSetting[] = [
  { id: "music", section: "Sound", label: "Music", description: "Background tunes.", type: "slider", min: 0, max: 100, step: 5 },
  { id: "sfx", section: "Sound", label: "Sound effects", type: "slider", min: 0, max: 100, step: 5 },
  { id: "mute", section: "Sound", label: "Mute when unfocused", type: "switch" },
  { id: "quality", section: "Graphics", label: "Quality", type: "segmented", options: [{ value: "low", label: "Low" }, { value: "mid", label: "Medium" }, { value: "high", label: "High" }] },
  { id: "shake", section: "Graphics", label: "Screen shake", description: "Turn off if it makes you dizzy.", type: "switch" },
  { id: "lang", section: "Game", label: "Language", type: "select", options: [{ value: "en", label: "English" }, { value: "fr", label: "Français" }, { value: "ja", label: "日本語" }] },
  { id: "hints", section: "Game", label: "Show hints", type: "switch" },
];

export default function Demo() {
  const [open, setOpen] = React.useState(false);
  const [log, setLog] = React.useState("");
  const [values, setValues] = React.useState<Record<string, unknown>>({ music: 60, sfx: 80, mute: true, quality: "mid", shake: false, lang: "en", hints: true });
  return (
    <div className="gz-card grid w-full max-w-xl gap-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <strong className="block text-base">Cloudvale · Day 12</strong>
          <span className="text-xs text-[var(--gz-text-muted)]">Resume, save, settings panel and quit confirmation.</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline">Music {String(values.music)}%</Badge>
          <Badge variant="outline">Quality: {String(values.quality)}</Badge>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setOpen(true)}>Pause</Button>
        <span className="text-sm text-[var(--gz-text-muted)]">or press <kbd>Esc</kbd></span>
        <span className="ml-auto text-xs text-[var(--gz-text-muted)]" aria-live="polite">{log || "4 actions · 7 settings"}</span>
      </div>
      <GameMenu
        open={open}
        onOpenChange={setOpen}
        escapeToOpen
        title="Paused"
        description="Cloudvale, day 12"
        items={ITEMS}
        settings={SETTINGS}
        values={values}
        formatValue={(_, v) => \`\${v}%\`}
        onValueChange={(id, v) => setValues((s) => ({ ...s, [id]: v }))}
        onAction={(id) => {
          setLog(\`Action: \${id}\`);
          if (id === "resume" || id === "quit") setOpen(false);
        }}
      />
    </div>
  );
}
`;export{e as default};