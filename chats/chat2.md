# Chat

_Started 2026-04-22 00:50 UTC_

---

## User

export as pdf the Direction B — Technical [b01 cover- colors - type - components - home] to use it when stat to build the portfolio in wordpress

## Assistant

I'll export the Direction B Technical style guide as a PDF.

_[tool: list_files]_

I'll look at the existing style guide and direction B technical files to build a print-ready PDF export.

_[tool: read_file]_

I need to see what the Direction B Technical artboards contain, and check if there are existing print versions.

_[tool: read_file]_

_[tool: snip]_

I need to look at direction-b-technical.jsx to find the B01-B04 artboards (cover, colors, type, components) plus home, then build a print-ready PDF.

_[tool: read_file]_

_[tool: snip]_

I'll build a dedicated print-ready HTML for the Direction B Technical style guide containing just the 5 artboards (cover, colors, type, components, home), then open it for print.

_[tool: read_file]_

_[tool: snip]_

Now I'll build the print file. Each artboard becomes a landscape page at its natural size (1120×700 for B01-B04, 1280×1800 for B05 home).

_[tool: write_file]_

_[tool: snip]_

_[tool: show_html]_

_[tool: snip]_

_[tool: done]_

Now I'll open the print dialog so you can save as PDF.

_[tool: open_for_print]_

Direction B print file is ready — 5 pages (cover · colors · type · components · home).

**[→ Open for print / Save as PDF](https://597d4302-3aae-45a0-b8b5-0f6a08793beb.claudeusercontent.com/v1/design/projects/597d4302-3aae-45a0-b8b5-0f6a08793beb/serve/AK%20Portfolio%20-%20Direction%20B%20Style%20Guide%20-%20Print.html?t=1c226cb3e57a0acec93fe75f4625361d5092b647b77181dda8eb7f9b0c3fbcba.140de224-4e59-44b3-a5db-10917a16ea6f.0e778abe-bb22-49a3-85ec-2e7426a9fe35.1776822602)**

In the print dialog: set **Margins → None**, enable **Background graphics** (critical for the dark theme), destination **Save as PDF**. The first 4 pages print at 1120×700, the home page at 1280×1800.

## User

Type / scale cutted, check it please

## Assistant

The Type page content is overflowing the 700px height. Let me check and fix.

_[tool: show_html]_

The B_Type artboard has 3 rows on left (display.xl at 100px + display.lg at 60px + h2 at 28px) plus 4 rows on right. The display.xl (100px font) is overflowing. Let me take a look and tighten it specifically for the print version by scaling down the Type page content.

_[tool: save_screenshot]_

_[tool: view_image]_

<+ snip old exploration>

_[tool: snip]_

_[tool: save_screenshot]_

_[tool: view_image]_

<+ snip>

_[tool: snip]_

I can see the issue — the "Sites that ship." display.xl sample wraps to 3 lines because "Sites that" doesn't fit on one line at 100px, and the column is too narrow. Combined with the other rows it overflows the 700px page height.

The cleanest fix for print is to override the B_Type artboard with a print-specific version that fits properly. Let me do that in the print file.

_[tool: str_replace_edit]_

_[tool: save_screenshot]_

<+>

_[tool: view_image]_

<+>

_[tool: snip]_

The screenshot is showing the old version — browser cached. Let me force a fresh load.

_[tool: save_screenshot]_

<+>

_[tool: view_image]_

<+>

_[tool: snip]_

Type page now fits — all 4 rows on each side visible within 700px. Right column text is being clipped because the screenshot is limited to ~910px wide; actual page is 1120px wide and will print correctly.

**[→ Reopen for print / Save as PDF](https://597d4302-3aae-45a0-b8b5-0f6a08793beb.claudeusercontent.com/v1/design/projects/597d4302-3aae-45a0-b8b5-0f6a08793beb/serve/AK%20Portfolio%20-%20Direction%20B%20Style%20Guide%20-%20Print.html?t=1c226cb3e57a0acec93fe75f4625361d5092b647b77181dda8eb7f9b0c3fbcba.140de224-4e59-44b3-a5db-10917a16ea6f.0e778abe-bb22-49a3-85ec-2e7426a9fe35.1776822602)**

In the print dialog: **Margins → None**, enable **Background graphics**, destination **Save as PDF**.

