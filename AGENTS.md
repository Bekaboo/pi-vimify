## Tests

- Name actions, textobjects, and Pi keybindings, never literal keys: do not
  mention or send hardcoded keys in test descriptions, assertions, or bodies,
  and never assume default bindings. Drive input by resolving actions from the
  compiled keymap. Literal key specs belong only in config/parser inputs under
  test.
- Do not assert default configs: defaults are free to change. Test config
  behavior instead (parsing, overrides, unbinding, and invalid inputs).

## Docs

- `README.md` holds overview, options table, FAQ; Highlights are for core
  workflows only, not minor addons.
- `docs/keymaps.md` are for key bindings and mode transitions only. No options,
  no non-key behavior, no prose restating that table entries are rebindable.
