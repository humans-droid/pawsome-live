# Pawsome Live – OBS setup (Windows laptop)

Every screen is a web page. OBS loads it from the link, so there is nothing to download each week.

**Base link:** `https://humans-droid.github.io/pawsome-live/`

## One-off setup (about 15 minutes)

In OBS: **Scene Collection → New** → call it `Pawsome Live 2.0` (your old setup stays safe under its old name).

Check **Settings → Video**: Base and Output resolution `1920x1080`.

### How to add a screen
**Sources + → Browser**, then:
- **URL:** the link below
- **Width** `1920`, **Height** `1080`
- ✅ **Control audio via OBS**
- ✅ **Shutdown source when not visible**
- ✅ **Refresh browser when scene becomes active** ← this restarts the timers each time you switch to the scene

| Scene | Browser source URL | Notes |
|---|---|---|
| 1 · PRE-LIVE | `…/prelive.html` | 10-minute timer starts when you switch to the scene |
| 2 · GOING LIVE | `…/live.html` | 5-minute timer, then plays the sitcom intro (once it's uploaded) and ends on "It's showtime!" |
| 3 · DRAW | `…/draw.html` | See the layout below |
| 4 · BRB | `…/brb.html` | |
| 5 · OUTRO | `…/outro.html` | |

Keep your existing mic and music sources and add them to each scene as before.

### Scene 3 · DRAW – order of sources (top of the list = front)
1. `Winner pop-up` – Browser `…/popup.html?type=winner` (hidden 👁 until needed)
1. `Drumroll pop-up` – Browser `…/popup.html?type=drumroll` (hidden) – fire it just before you reveal
2. `Free tickets pop-up` – Browser `…/popup.html?type=freebie` (hidden)
3. `Share pop-up` – Browser `…/popup.html?type=share` (hidden)
4. `Last call pop-up` – Browser `…/popup.html?type=lastcall` (hidden)
5. `Frames` – Browser `…/draw.html`
6. `Jess cam`
7. `Marcus cam`
8. `Reveal page` – Window Capture of the Chrome window showing pawsomecomps.com/reveal-the-winner/

Position each with **right-click → Transform → Edit Transform**:

| Source | Position X | Position Y | Bounding box width | Bounding box height |
|---|---|---|---|---|
| Jess cam | 40 | 40 | 720 | 405 |
| Marcus cam | 40 | 490 | 720 | 405 |
| Reveal page | 800 | 40 | 1080 | 855 |

Set **Bounding Box Type** to *Scale to outer bounds* so each fills its frame.

**Reveal page tip:** hold **Alt** and drag the top edge down to crop off the WordPress admin bar and the site menu, so viewers only see the dropdown and the winner. Crop it once and OBS remembers it.

Want Marcus on top and Jess underneath? Use `…/draw.html?swap=1` and swap the two camera positions.

### Pop-up hotkeys
**Settings → Hotkeys** and search for each pop-up name. Set *Show* and *Hide* keys, for example:

| Pop-up | Show | Hide |
|---|---|---|
| Winner | F1 | Shift+F1 |
| Free tickets added | F2 | Shift+F2 |
| Share the live | F3 | Shift+F3 |
| Last call | F4 | Shift+F4 |
| Drumroll | F5 | Shift+F5 |

Each one animates in with its own sound effect (drumroll, fanfare + applause, ka-ching, whoosh, ding-dong), stays about 7 seconds, then fades out by itself. Add `&sound=0` to a link to mute it or `&vol=0.5` to make it quieter. Press *Hide* afterwards so it's ready to play again next time.

Want different wording? Add `&text=Your words here` to the end of the link, e.g. `…/popup.html?type=freebie&text=10 free tickets on the Stanley!`

## Extras
- **Snow** turns on automatically in December. Add `?xmas=0` to any link to turn it off.
- **Different timer length:** `…/prelive.html?min=8`
- **Skip the intro video:** `…/live.html?intro=0`

## Each week
Only the comps change: the 3 headline cards and the scrolling "Tonight's draws" list (pre-live, going-live and BRB screens), plus the "New tonight" comps on the outro (signed-off launches from the LAUNCH CALENDAR), all in assets/comps.js. Ask Claude to refresh them (it takes a couple of minutes), or set up the weekly scheduled task that does it on Wednesday mornings.

## Control dock – up-next tracker, wheel spins and tonight's winners
**Docks → Custom Browser Docks** → Dock Name `Pawsome Control`, URL `https://humans-droid.github.io/pawsome-live/control.html` → Apply. Drag the dock wherever suits (Jess can run it).

- **Next draw ▶** moves the "Now drawing / Up next" strip on the draw screens along. Click any draw to jump to it; ✕ hides one you're not doing tonight.
- **+1 SPIN 🎡** every time someone posts their order number and you spin the wheel – the counter on screen bumps with a wheel sound.
- **Tonight's winners**: type the name (the prize fills in with the current draw) → Add winner → press your Winner pop-up key and it shows their name. Every winner added scrolls along the bottom of the outro.
- Everything resets itself the next day, or tap **Start a fresh live** (twice).

Test it once before Wednesday: press Next draw and +1 SPIN in the dock and check the draw scene updates.

## Pop-ups from the dock (recommended)
OBS hotkeys can only *show* a source, so F1 won't replay until the pop-up is hidden again. Instead:
1. In each pop-up's Browser source, add `&mode=dock` to the end of the URL, e.g. `…/popup.html?type=winner&mode=dock`.
2. Turn their 👁 **on** and leave them on – they stay invisible until triggered.
3. Use the 🎬 Pop-ups buttons in the Pawsome Control dock – they replay every time you press them.
