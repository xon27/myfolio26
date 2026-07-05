# Cursor Style 1 — DIY Guide

A beginner-friendly walkthrough for adding **Curzr Cursor Style 1** (rotating arrow pointer + white grid background) to your portfolio yourself.

Your reference file: `src/customecursor.md`

---

## What you are building

| Piece | What it does |
|-------|----------------|
| **Arrow pointer** | A small SVG arrow that follows the mouse and rotates in the direction you move |
| **Grid background** | White `#ffffff` with light grey grid lines `#eef1f4` |

In `customecursor.md`, this is **cursor-1** → class `ArrowPointer`.

---

## Before you start

1. Run `npm run dev` and confirm the site works with the **default dot + ring** cursor.
2. Open these files side by side:
   - `src/customecursor.md` (reference code)
   - `src/components/customcursor.jsx` (you will edit this)
   - `src/index.css` (background + cursor styles)

---

## Step 1 — Add the arrow HTML

Open `src/components/customcursor.jsx`.

Replace the current return (`<div id="cur">` and `<div id="cur-r">`) with the arrow markup.

Add this inside your component’s `return`:

```jsx
<div className="curzr-arrow-pointer" ref={cursorRef} hidden>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true">
    <path
      className="inner"
      d="M25,30a5.82,5.82,0,0,1-1.09-.17l-.2-.07-7.36-3.48a.72.72,0,0,0-.35-.08.78.78,0,0,0-.33.07L8.24,29.54a.66.66,0,0,1-.2.06,5.17,5.17,0,0,1-1,.15,3.6,3.6,0,0,1-3.29-5L12.68,4.2a3.59,3.59,0,0,1,6.58,0l9,20.74A3.6,3.6,0,0,1,25,30Z"
      fill="#F2F5F8"
    />
    <path
      className="outer"
      d="M16,3A2.59,2.59,0,0,1,18.34,4.6l9,20.74A2.59,2.59,0,0,1,25,29a5.42,5.42,0,0,1-.86-.15l-7.37-3.48a1.84,1.84,0,0,0-.77-.17,1.69,1.69,0,0,0-.73.16l-7.4,3.31a5.89,5.89,0,0,1-.79.12,2.59,2.59,0,0,1-2.37-3.62L13.6,4.6A2.58,2.58,0,0,1,16,3m0-2h0A4.58,4.58,0,0,0,11.76,3.8L2.84,24.33A4.58,4.58,0,0,0,7,30.75a6.08,6.08,0,0,0,1.21-.17,1.87,1.87,0,0,0,.4-.13L16,27.18l7.29,3.44a1.64,1.64,0,0,0,.39.14A6.37,6.37,0,0,0,25,31a4.59,4.59,0,0,0,4.21-6.41l-9-20.75A4.62,4.62,0,0,0,16,1Z"
      fill="#111920"
    />
  </svg>
</div>
```

Also add at the top of the component:

```jsx
const cursorRef = useRef(null)
```

**Check:** Save the file. You should see a broken/old cursor for now — that is expected until Step 2–3.

---

## Step 2 — Copy the ArrowPointer class

In `customecursor.md`, find the class `ArrowPointer` (around line 496).

1. Create a new file: `src/lib/arrowPointer.js`
2. Copy the entire `ArrowPointer` class into that file
3. Add `export` before the class:

```js
export class ArrowPointer {
  // ... paste the class body here
}
```

**Small React fix:** The original code uses `document.querySelector(".curzr-arrow-pointer")`. In React, pass the element from your ref instead.

Change the constructor from:

```js
constructor() {
  this.cursor = document.querySelector(".curzr-arrow-pointer")
```

To:

```js
constructor(cursorEl) {
  this.cursor = cursorEl
```

**Optional fix for fixed positioning:** In the `move()` method, use `event.clientX` and `event.clientY` instead of `pageX` + `getBoundingClientRect()`. That works better with `position: fixed` in a scrolling page.

---

## Step 3 — Wire it up in customcursor.jsx

Replace the old GSAP dot/ring logic inside `useEffect` with:

```jsx
import { ArrowPointer } from '../lib/arrowPointer'

useEffect(() => {
  const el = cursorRef.current
  if (!el) return

  const cursor = new ArrowPointer(el)

  const onMove = (e) => cursor.move(e)

  document.addEventListener('mousemove', onMove, { passive: true })

  return () => {
    document.removeEventListener('mousemove', onMove)
    cursor.hidden()
  }
}, [])
```

Remove the old `#cur` / `#cur-r` refs and GSAP cursor code.

**Check:** Move your mouse — the arrow should follow you and rotate when you move in different directions.

---

## Step 4 — Add the grid background (Style 1 look)

Open `src/index.css`.

### 4a. Add CSS variables in `:root`

```css
:root {
  --cursor-1-bg: #ffffff;
  --cursor-1-bg-line: #eef1f4;

  --bg: var(--cursor-1-bg);
  /* keep your other variables... */
}
```

### 4b. Apply the grid on `body`

Replace `background: var(--bg);` on `body` with:

```css
body {
  background-color: var(--cursor-1-bg);
  background-image:
    linear-gradient(var(--cursor-1-bg-line) 1px, transparent 1px),
    linear-gradient(to right, var(--cursor-1-bg-line) 1px, var(--cursor-1-bg) 1px);
  background-size: 40px 80px;
  background-position: center;
  background-attachment: fixed;
  cursor: none;
  /* ...rest of your body styles */
}
```

This matches `.container-cursor-1` from `customecursor.md` (lines 74–80).

### 4c. Let the hero show the grid

In `#hero`, set:

```css
#hero {
  background: transparent;
}
```

So the body grid shows through the hero section.

---

## Step 5 — Update cursor CSS

Remove the old styles for `#cur` and `#cur-r` in `index.css`.

Add:

```css
.curzr-arrow-pointer {
  opacity: 0;
}

.curzr-arrow-pointer svg {
  display: block;
  width: 100%;
  height: 100%;
}

@media (hover: none), (pointer: coarse) {
  body { cursor: auto; }
  .curzr-arrow-pointer { display: none !important; }
}
```

The `ArrowPointer` class sets `opacity: 1` when it initializes.

---

## Step 6 — Test checklist

- [ ] Preloader finishes and arrow appears
- [ ] Arrow follows the mouse smoothly
- [ ] Arrow rotates when you move in different directions
- [ ] White grid background is visible on the whole page
- [ ] Hero section shows the grid (not a solid block covering it)
- [ ] On mobile / touch, normal cursor shows (arrow hidden)

---

## File map (quick reference)

```
src/
├── customecursor.md          ← full reference (all 6 cursor styles)
├── CURSOR-STYLE-1-GUIDE.md   ← this guide
├── lib/
│   └── arrowPointer.js       ← YOU create this (Step 2)
├── components/
│   └── customcursor.jsx      ← YOU edit this (Steps 1 & 3)
└── index.css                 ← YOU edit this (Steps 4 & 5)
```

`App.jsx` already imports `<CustomCursor />` — no change needed there.

---

## Troubleshooting

**Arrow does not show**
- Check the browser console for errors
- Make sure `cursorRef` is passed to `ArrowPointer`
- Confirm `hidden` is removed in `init()` inside the class

**Arrow does not rotate**
- Make sure `mousemove` is on `document`, not only on one section
- Check that `move(event)` is being called

**Grid not visible**
- Confirm `background-image` is on `body`, not only on `#hero`
- Make sure `#hero` is not using a solid `background` that covers the grid

**Old dot cursor still shows**
- Remove `#cur` and `#cur-r` from `customcursor.jsx`
- Remove `#cur` / `#cur-r` CSS from `index.css`

---

## Want a different style later?

| Style | Class in .md | Background variables |
|-------|----------------|----------------------|
| 1 | `ArrowPointer` | `--cursor-1-bg`, `--cursor-1-bg-line` |
| 2 | `BigCircle` | `--cursor-2-bg`, `--cursor-2-bg-line` |
| 3 | `RingDot` | `--cursor-3-bg`, `--cursor-3-bg-line` |
| 4 | `CircleAndDot` | `--cursor-4-bg`, `--cursor-4-bg-line` |
| 5 | `GlitchEffect` | `--cursor-5-bg`, `--cursor-5-bg-line` |
| 6 | `MotionBlur` | `--cursor-6-bg`, `--cursor-6-bg-line` |

Same steps — swap the class, HTML markup, and background variables.

---

## Suggested order of work

1. Get the **arrow cursor** working first (Steps 1–3)
2. Then add the **grid background** (Step 4)
3. Clean up old CSS last (Step 5)

Do one step at a time, save, and refresh the browser after each step. That makes it much easier to spot what broke if something goes wrong.

Good luck — you've got this!
