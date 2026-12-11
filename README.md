# Byte Clicker & DOM JavaScript Exercises

![Byte Clicker screenshot](docs/byte-clicker.png)

Tech Stack: HTML5, CSS3, Vanilla JavaScript (DOM API, localStorage)

This repo has my DOM exercises from Generation Thailand's Junior Software Developer Bootcamp (JSD13). The main project is **Byte Clicker**, a browser clicker game in the [`clicker-game/`](clicker-game/) folder.

## Byte Clicker

### Feature

- Click the `</>` button to earn bytes, with small "+1" animations for each click.
- Buy 3 upgrades: **Faster Compiler** (+1 byte per click), **Auto Script** (+1 byte per second) and **Cloud Server** (+5 bytes per second). Each upgrade gets more expensive after you buy it.
- Upgrade cards light up when you have enough bytes to buy them.
- Enter a player name before you start. The form is checked before the game starts.
- Dark and light theme toggle.
- Progress, name and theme are saved in `localStorage`, so the game continues after a page refresh. A reset button starts over.

### Implementation Details

- One click listener on the upgrade list handles all 3 upgrade cards (event delegation with `closest()` and `dataset`).
- The name form uses `preventDefault()` and its own validation messages.
- No libraries or frameworks are used, only the browser DOM API.

### How to Run

```bash
git clone https://github.com/bird-sitthan/jsd13-week07-dom.git
```

Then open `clicker-game/index.html` in your browser.

## DOM Exercises

The other folders are step-by-step DOM exercises. Work through them in order. Each folder is self-contained — open its
`index.html` in a browser (and the console, F12) and edit its `script.js`.

1. **`01-selectors/`** — select elements (`querySelector`,
   `querySelectorAll`) and log/react to them.
2. **`02-content-and-classes/`** — read/write `textContent` and
   `innerHTML`, get/set attributes, toggle classes, use `dataset`.
3. **`03-events-basics/`** — `addEventListener` for click/mouseover/keydown,
   and the event object (`event.type`, `event.target`, `event.key`).
4. **`04-form-events/`** — form `submit` and `input` events,
   `preventDefault`, reading input values.
5. **`05-create-and-remove/`** — build elements with `createElement`,
   add them with `append`/`prepend`, remove them with `remove()`, all
   driven by the click events from step 3.
6. **`06-todo-list/`** — put it all together: a working to-do list
   (add, delete, mark done).

Stuck? Check out the `solution` branch (`git checkout solution`) to compare.
