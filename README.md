[README.md](https://github.com/user-attachments/files/36252506/README.md)
# Estate — a 3D command center for your business and life

Your whole business, built as a world you can walk into. Every part of your life is a **wing** of a 3D estate, every workstream is a **room**, and every room has its own task board, tools and sticky notes. Open it in a browser on your phone or laptop. No sign-up, no install.

![The estate at night](overview-clean.png)

> **Live demo:** open `index.html`, or turn on GitHub Pages (steps below) for a shareable link.
> The demo shows a made-up owner, "Jordan", who runs a juice bar, freelance design work, a content channel, a detailing side hustle and an online store.

---

## What it does

**Go four levels deep**

1. **Estate:** all wings at once, each with its open task count and a status light.
2. **Wing:** its rooms, what's in progress and what's next.
3. **Room:** a To do / In progress / Done board, a dropdown of common tasks, sticky notes and room-specific tools.
4. **Task:** rename it, change its status or due date, add a next step and notes, flag it for your decision, and see its full history.

| Stock check | Sales | Sticky notes on the bed |
|---|---|---|
| ![](room-stock.png) | ![](room-sales.png) | ![](room-notes.png) |

| Client pipeline + payments | Task detail | Logistics yard with trucks |
|---|---|---|
| ![](room-clients.png) | ![](task-detail.png) | ![](logistics-yard.png) |

**Room tools**

- **Stock check:** enter what's on hand. Each item shows OK, Order X or Low, and low items turn their 3D shelf red.
- **Sales log:** enter daily sales, transactions and followers. It shows the last 7 days vs. the 7 days before.
- **Client pipeline:** stages (Lead → Talking → Building → Delivered), price, paid/owed totals.
- **Posting tracker:** daily check-offs and views per platform, with weekly totals.
- **Habit rooms:** streaks plus a 14-day history grid (gym, code, GitHub, reading, anything).
- **Daily and weekly checklists** that reset on their own.

**Around the estate**

- **Today's habits** with streaks, and you can add your own.
- **Waiting on you:** decisions only you can make.
- **Since your last visit:** what changed.
- **Brief me:** a written summary of your day, which **Voice** reads out loud.
- **Live ticker**, **minimap**, **search** (`/`), number keys `1–9` to jump between wings, and `H` to hide the panels.
- **Auto / On duty / Off duty** modes. Day and night lighting follows the clock, and Off duty dims everything.
- **Phone layout:** a full-screen map, a bottom dock (Map, Wings, Me, Brief) and a resizable bottom sheet.

| Phone map | Phone room | Phone "Me" |
|---|---|---|
| ![](phone-map.png) | ![](phone-room.png) | ![](phone-me.png) |

---

## Quick start

1. Download or clone this repo.
2. Open `index.html` in Chrome, Safari or Edge. That's it.

**Put it online with GitHub Pages (free):**

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute your estate is live at `https://<your-username>.github.io/<repo-name>/`.

---

## Make it yours: edit `config.js`

Everything about the world is in **`config.js`**. You never need to touch `index.html`.

```js
window.ESTATE = {
  id: 'juniper-demo',        // storage key prefix: give every estate its own
  title: 'Juniper Estate',
  owner: 'Jordan',           // used in the brief ("Good morning, Jordan")
  monogram: 'J',
  accent: '#2F6BFF',
  sampleData: true,          // set to false for a real client (no fake history)
  wings: [ /* ... */ ],
  tasks: [ /* ... */ ],
  // notes, habits, platforms, stock, daily, weekly, stages, clients, presets, numbers
};
```

**A wing**

```js
{ id: 'kitchen', name: 'Kitchen', v: 'Juniper Juice Bar', col: '#ff8a3d', rect: [-21, -14, 20, 10],
  blurb: 'The juice bar: stock, sales, outreach and socials.',
  rooms: [
    // [id, name, furniture kind, description, tool (optional)]
    ['cooler', 'Walk-in cooler', 'cooler', 'Count stock and place orders.', 'stock'],
    ['counter', 'Counter', 'counter', 'Daily sales.', 'sales']
  ] }
```

**Layout grid** (`rect` is `[centerX, centerZ, width, depth]`):

| | Left (x −21, w 20) | Center (x 0, w 18) | Right (x 21, w 20) |
|---|---|---|---|
| Top (z −14, d 10) | wing | wing | wing |
| Middle (z 0, d 12) | wing | **Great Hall** | wing |
| Bottom (z 14, d 10) | wing | wing | wing |

Add `road: true` to a wing at `[56, 0, 16, 26]` to get the logistics yard with the truck road.

**Furniture kinds:** `strategy` `studio` `office` `phone` `edit` `writing` `post` `cooler` `counter` `window` `map` `lab` `garage` `chapel` `garden` `library` `bed` `gym` `family` `home` `safe` `dock` `racks` `dispatch`

**Room tools:** `stock` · `sales` · `daily` · `weekly` · `posts` · `clients` · `clients:Lead|Talking` (filter by stage) · `habits:gym|code` (habit IDs)

**A task:** `[wing, room, title, 'todo'|'doing'|'done', dueInHours, needsYou 0|1, notes, nextStep]`

**Numbers panel:** each entry has a `calc`, one of `streak:<habitId>`, `posts7`, `sales7`, `clients`, `paid`, `low`, `open`, or a fixed `value`.

---

## Your data

Tasks, notes, habits, stock and sales are saved in **your browser on your device** (localStorage). Nothing is sent to a server. Clearing your browser data or switching devices starts fresh. Syncing across devices or sharing with a team needs a small database and isn't included in this version.

## Built with

- [three.js r128](https://threejs.org/) for the 3D world, loaded from a CDN
- Plain HTML, CSS and JavaScript in a single `index.html`, with no build step

---

## Want one built for you?

I build custom estates for small businesses, creators and founders. You choose the wings, rooms, tools and style.

- **Book a free 20-minute call:** [calendly.com/shortercapital](https://calendly.com/shortercapital/build-your-world-20-minute-call)
- **X:** [@ShorterLukas](https://x.com/ShorterLukas): DM "WORLD"
- **LinkedIn:** [Lukas Shorter](https://www.linkedin.com/in/lukas-shorter-a2b80a307/)

© 2026 Lukas Shorter. All rights reserved. See [LICENSE](LICENSE).
