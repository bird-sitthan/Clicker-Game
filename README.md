# Clicker Game — Interactive DOM Web App

![Byte Clicker screenshot](docs/byte-clicker.png)

Tech Stack: HTML5, CSS3, Vanilla JavaScript (DOM API, localStorage)

**Byte Clicker** is a browser clicker game where you click to "compile" bytes and spend them on upgrades. It was built for the DOM module at Generation Thailand's Junior Software Developer Bootcamp (JSD13). The game is in the [`clicker-game/`](clicker-game/) folder.

## Feature

- Click the `</>` button to earn bytes, with small "+1" animations for each click.
- Buy 3 upgrades: **Faster Compiler** (+1 byte per click), **Auto Script** (+1 byte per second) and **Cloud Server** (+5 bytes per second). Each upgrade gets more expensive after you buy it.
- Upgrade cards light up when you have enough bytes to buy them.
- Enter a player name before you start. The form is checked before the game starts.
- Dark and light theme toggle.
- Progress, name and theme are saved in `localStorage`, so the game continues after a page refresh. A reset button starts over.

## Implementation Details

- One click listener on the upgrade list handles all 3 upgrade cards (event delegation with `closest()` and `dataset`).
- The name form uses `preventDefault()` and its own validation messages.
- No libraries or frameworks are used, only the browser DOM API.

## How to Run

```bash
git clone https://github.com/bird-sitthan/jsd13-week07-dom.git
```

Then open `clicker-game/index.html` in your browser.
