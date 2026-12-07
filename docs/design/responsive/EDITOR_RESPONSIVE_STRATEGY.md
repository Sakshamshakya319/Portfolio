# Tiptap Editor Responsive Strategy

The repository does not currently install Tiptap. This future contract does not select plugins or implement an editor.

- Desktop toolbar can group common formatting and contextual block actions; avoid a permanently occupied narrow side rail.
- Tablet collapses secondary commands into labeled overflow menus while keeping undo/redo and save state easy to locate.
- Mobile toolbar wraps or uses a visible contextual menu that does not cover the selection; selection handles and native text selection remain usable.
- No arrow keys or ordinary text shortcuts are intercepted outside the active editor command. Every formatting action has a labeled keyboard-operable button and announced pressed state when applicable.
- Code blocks, images, tables, diagrams, and embeds use contextual insert/edit dialogs with visible labels, validation, cancel, and focus return.
- Draft status, autosave confirmation, save error, and unsaved navigation warning are textual and announced without stealing focus.
- Preview can switch to read mode; editor failure retains safe draft content where possible.
- Mobile editing supports ordinary text, headings, links, and save. Advanced table/diagram manipulation may recommend larger screens, but never blocks save, preview, or leaving safely.

Validate exact Tiptap behavior and plugin accessibility in the implementation phase against current official documentation and actual installed version.
