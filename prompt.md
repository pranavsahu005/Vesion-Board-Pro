# AI-OPTIMIZED ENGINEERING SPEC: Vision Board Mind Map (Phase 2)

## 🎯 ACT AS: Senior Full-Stack Engineer & AI Architect
Your goal is to perform a **Surgical Upgrade** of the current Vision Board application into a **Unified Creative Intelligence Workspace**. 

---

## 🏗️ SYSTEM ARCHITECTURE OVERVIEW (PHASE 2)
The project is a browser-based SPA using **React 18**, **Fabric.js 5.3**, and **TailwindCSS**.
- **Rendering Engine:** Infinite Canvas (Fabric.js) with Viewport Culling.
- **Persistence:** Client-side only. **IndexedDB (via `idb` library)** for boards, **LocalStorage** for settings.
- **UI Paradigm:** **Glassmorphism** (Frosted glass panels, backdrop-blur, soft shadows).
- **Dual Mode:** 
  - `life`: Aesthetic, rounded, pastel, personal tools (Habits, Journal, Stickers).
  - `flow`: Technical, sharp, monospace, dev tools (Flowcharts, Code Blocks, API Cards).

---

## 🛠️ CORE MODULE TASKS (Surgical Implementation)

### 1. Persistence Layer (`utils/storageHelpers.js`)
- **Implement IndexedDB:** Use `idb` to store large board JSON objects and thumbnails.
- **Auto-Save:** Debounced save (500ms) on any canvas modification.
- **Version History:** Store up to 10 snapshots per board.

### 2. Infinite Canvas Engine (`utils/fabricHelpers.js` & `components/Canvas.js`)
- **Virtual Workspace:** 100,000 x 100,000 pixels.
- **Viewport Culling:** Only render objects within `viewport + 200px buffer`.
- **Navigation:** Middle-mouse/Alt-click to pan. Scroll to zoom (10% to 800%).
- **Sections:** Allow users to create "Section Zones" (Rectangles with labels) for organization.

### 3. Smart Node System (`utils/smartNodes.js`)
- **First-Class Connections:** Every object has 4 anchor points. Click-drag to draw connectors.
- **Metadata Storage:** Every node object must track: `notes` (string), `tasks` (array), `links` (array), `type` (e.g., 'journal', 'api', 'photo').
- **Smart Panels:** Side panel (`NodePanel.js`) that edits selected node metadata.

### 4. Component Restoration & Polish
- **Restored Components:** `HabitTracker.js`, `DailyPlanner.js`, `DrawingTool.js`.
- **New Components:** `ModeToggle.js` (Life/Flow switch), `BoardGallery.js` (Home screen grid).
- **Styling:** Update `main.css` with CSS variables for 6 themes (Aurora, Daylight, etc.).

---

## 📡 EXTERNAL DEPENDENCIES (CDNs)
Ensure `index.html` includes:
1. `https://cdn.jsdelivr.net/npm/idb@7/build/umd.js` (IndexedDB)
2. `https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js`
3. `https://cdn.tailwindcss.com`
4. `https://fonts.googleapis.com/css2?family=Quicksand:wght@300;700&family=JetBrains+Mono&family=Dancing+Script`

---

## 📋 CODING CONVENTIONS
- **Strictly Functional:** Use React Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`).
- **Surgical Edits:** Do not delete existing utility logic unless it conflicts with the new engine.
- **Tailwind Only:** No inline styles unless dynamically calculated for the canvas.
- **State Management:** Keep `App.js` as the central state hub for `currentBoard` and `canvas`.

---

## 🚀 EXECUTION INSTRUCTIONS
1. **Initialize Persistence:** Set up the IndexedDB store first.
2. **Setup Infinite Canvas:** Implement panning and zooming in `App.js`.
3. **Wire Dual-Mode:** Ensure the toolbar changes icons/styles when `mode` state changes.
4. **Deploy Smart Nodes:** Enable the connection logic between any two Fabric objects.

**Final Output Goal:** A professional, visually stunning, high-performance workspace that survives refreshes and supports both personal dreams and technical diagrams.
