/**
 * Rendering helpers for the `/marks` finder, trimmed from the shared overlay
 * widgets this extension grew up with.
 *
 * The finder draws its own frame rather than a full page, so it needs only the
 * row layout and the window maths: a list row with a cursor and a selected
 * band, left padding, and the first row of a window that keeps the selection
 * in view.
 */

import type { Theme } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";

/** Horizontal padding the finder adds on each side of its frame. */
export const PAGE_PADDING_X = 2;

/** Cursor drawn in front of the selected row, as pi's select lists draw it. */
const SELECTED_CURSOR = "›";

/** SGR reset of every attribute. */
const FULL_RESET = "\x1b[0m";

/**
 * SGR reset of bold, dim and the foreground only.
 *
 * The background is left alone, which is the point: it is owned by the
 * enclosing component and still being painted.
 */
const ATTRIBUTE_RESET = "\x1b[22;39m";

/** SGR faint on, then off again with the dim it sets. */
const FAINT = "\x1b[2m";
const FAINT_OFF = "\x1b[22m";

/**
 * Truncate styled text to a width while keeping an enclosing background.
 *
 * `truncateToWidth` ends the kept prefix with a full SGR reset, so the
 * ellipsis, and everything after it, would fall back to the terminal's default
 * background instead of the selected row's. Swapping that reset for one that
 * clears only bold/dim and the foreground keeps the background running to the
 * end of the row.
 *
 * @param text - Styled text to cut.
 * @param width - Row width in cells.
 * @param ellipsis - Plain mark appended to a cut row.
 * @param pad - Whether to pad the row to the full width.
 * @returns The text, cut to the width with no full reset left in it.
 */
function truncateKeepingBackground(
  text: string,
  width: number,
  ellipsis = "...",
  pad = false,
): string {
  const dimmed = ellipsis ? `${FAINT}${ellipsis}${FAINT_OFF}` : "";
  return truncateToWidth(text, width, dimmed, pad).replaceAll(
    FULL_RESET,
    ATTRIBUTE_RESET,
  );
}

/**
 * Pad plain text on the left to a terminal width.
 *
 * @param text - Text without ANSI attributes.
 * @param width - Target terminal columns.
 * @returns The text preceded by spaces, unchanged when already wide enough.
 */
export function padLeft(text: string, width: number): string {
  const missing = width - visibleWidth(text);
  return missing > 0 ? " ".repeat(missing) + text : text;
}

/**
 * Render one finder row as pi's select lists render theirs.
 *
 * The cursor row opens with an accent cursor, its label is bold, and the whole
 * row sits on the `selectedBg` band; every other row reserves the cursor column
 * and stays plain.
 *
 * @param theme - Active theme.
 * @param label - Row's own name, plain text, already padded to its column.
 * @param columns - Styled columns after the label, such as the place and text.
 * @param width - Row width, so the band reaches both edges of the frame.
 * @param selected - Whether this row carries the cursor.
 * @returns The row cut and padded to width, on the band when selected.
 */
export function listRow(
  theme: Theme,
  label: string,
  columns: readonly string[],
  width: number,
  selected: boolean,
): string {
  const cursor = selected ? theme.fg("accent", SELECTED_CURSOR) : " ";
  const row = [cursor, selected ? theme.bold(label) : label, ...columns];
  const line = row.join(" ");
  // The selected row paints its own band, so its cut must not clear it.
  return selected
    ? theme.bg(
        "selectedBg",
        truncateKeepingBackground(line, width, "...", true),
      )
    : truncateToWidth(line, width, "...", true);
}

/**
 * Index of the first row of a window that keeps one row selected.
 *
 * @param selected - Index of the selected row within all rows.
 * @param total - Number of rows there are.
 * @param capacity - Rows the window holds.
 * @returns Index of the window's first row.
 */
export function windowStart(
  selected: number,
  total: number,
  capacity: number,
): number {
  const last = Math.max(0, total - capacity);
  return Math.min(last, Math.max(0, selected - Math.floor(capacity / 2)));
}
