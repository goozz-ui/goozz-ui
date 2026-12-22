var e=`// The numbers of the alert dialog's header and footer (src/components/ui/alert-dialog.tsx): the header is
// grid gap-2, the footer flex-col-reverse gap-3, and a row to the right from the sm breakpoint.
// Dependency-free: the PR workflow runs the tests without node_modules.

/** Lengths in design px. A board narrower inside than \`rowFrom\` stacks its buttons: the 2D sm breakpoint, read from the board. */
export const ALERT_DIALOG = { headGap: 8, footerGap: 12, rowFrom: 340 } as const;

export type AlertDialogBox = { x: number; y: number; width: number; height: number };

/** Where Cancel and the action stand in a footer \`room\` wide that begins at \`top\`: side by side at the right, or the action over Cancel. */
export function alertDialogFooter(room: number, top: number, cancel: number, action: number, height: number): { cancel: AlertDialogBox; action: AlertDialogBox } {
  const { footerGap, rowFrom } = ALERT_DIALOG;
  if (room >= rowFrom && cancel + footerGap + action <= room) {
    return { action: { x: room - action, y: top, width: action, height }, cancel: { x: room - action - footerGap - cancel, y: top, width: cancel, height } };
  }
  return { action: { x: 0, y: top, width: room, height }, cancel: { x: 0, y: top + height + footerGap, width: room, height } };
}
`;export{e as default};