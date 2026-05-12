For Trickle AI — Deeply Detailed Engineering & Design Specification

EXECUTIVE CONTEXT & MARKET RESEARCH SUMMARY
Before implementing Phase 2, understand WHY this upgrade matters. The mind mapping and vision board software market was valued at $1.7 billion USD in 2024 and is projected to reach $5.5 billion by 2035 at 11.2% CAGR. Despite this massive growth, a deep analysis of every major competitor — Miro, Ayoa, XMind, MindMeister, MindNode, ClickUp, Milanote, Vizzy, Dreamer, Why Vision Board, Vision Board 2025 — reveals a massive unmet gap in the market:
CRITICAL MARKET GAPS IDENTIFIED:

Every existing vision board app is either a "pretty picture collector" (Pinterest clone) OR a rigid structured planner — NONE merges freeform creative canvas with structured daily execution planning in one unified workspace.
All vision board apps reviewed show complaints about: data loss when subscription lapses, boards disappearing, no scrolling in photo pickers, locked features behind aggressive paywalls from first launch, no gender-neutral design, no offline mode, image search not working.
Mind mapping tools (Miro, XMind) are powerful but completely disconnected from personal life planning — you cannot attach a daily habit tracker or memory journal to a mind map node.
Zero apps exist that serve BOTH the creative personal user (memory maker, vision board, journal, mood tracker) AND the technical professional user (developer flowchart, code planning map, architecture diagram, project sprint board) inside ONE application with context-aware workspaces.
No app allows you to attach videos, PDFs, memes, GIFs, voice notes, and stickers directly to mind map nodes as first-class content types — they all treat media as second-class decoration.
The "infinite canvas" concept exists in Miro but is enterprise-priced and has a steep learning curve. No consumer-friendly infinite canvas app exists that is free, beautiful, and multi-purpose.

YOUR COMPETITIVE ADVANTAGE TO BUILD:
You are building the world's first Unified Creative Intelligence Workspace — a single application that is simultaneously a Vision Board, Mind Map Engine, Daily Life Planner, Memory Journal, Developer Diagram Tool, and Multimedia Scrapbook — all living on one infinite canvas with no artificial feature walls.

PHASE 2 COMPLETE FEATURE SPECIFICATION
SECTION 1 — INFINITE CANVAS ARCHITECTURE UPGRADE
The existing canvas using Fabric.js must be upgraded to support a true infinite scrollable workspace. This is the foundational upgrade that enables everything else.
Implementation Requirements:
The canvas must support a virtual coordinate space of 100,000 x 100,000 pixels minimum, with the visible viewport being a window into this space. Users should be able to zoom from 10% to 800% using pinch gestures on touch devices and Ctrl+scroll on desktop. The canvas must implement viewport culling — only objects within the current visible area plus a 200px buffer are rendered, keeping performance smooth regardless of total canvas size. Add a minimap navigator in the bottom right corner that shows a zoomed-out bird's eye view of the entire canvas with a highlighted rectangle showing current viewport position. Users can click anywhere on the minimap to instantly jump to that location. Implement canvas sections — users can right-click on any empty canvas area and create a named section/zone with a colored border and label (example: "My 2025 Goals", "Work Projects", "Dream Travel"). Sections act as visual containers but do not restrict object placement. Add a "Go To Section" dropdown in the top navigation for fast navigation across large canvases. Canvas state must be auto-saved to localStorage every 30 seconds with a visual "Saved" indicator. Add manual Save button. Export entire canvas as PNG at 4K resolution, export selected section only, export as PDF with multiple pages (one per section), export canvas as JSON for later import.

SECTION 2 — DUAL-MODE WORKSPACE SYSTEM (THE CORE INNOVATION)
This is your biggest differentiator. The application must support two primary workspace modes that users can switch between instantly, and hybrid boards that combine both:
Mode A — LIFE CANVAS MODE (For Personal Users, Dreamers, Memory Makers, Planners)
This mode has a warm, aesthetic UI with rounded corners, soft shadows, pastel and vibrant color themes. The toolbar shows: Vision Board tools, Sticker library, Photo & Video upload, Journal cards, Habit tracker widgets, Mood board layouts, Daily planner cards, Memory timeline.
Mode B — FLOW MAP MODE (For Developers, Architects, Project Managers, Students)
This mode has a clean, technical UI with sharp geometry, monospace font options, dark/light professional themes. The toolbar shows: Flowchart shapes (decision diamonds, process rectangles, start/end ovals, database cylinders, parallelograms for I/O), connector arrows with labels, swimlane dividers, code snippet blocks with syntax highlighting, UML diagram elements, ERD relationship lines, Kanban column zones, sprint board widgets, API endpoint cards, component boxes, sequence diagram arrows.
Mode Switch Button: A clearly visible toggle in the top center of the app that says "Life Canvas" / "Flow Map" with animated transition between modes. All existing canvas objects remain — only the toolbar, color palette defaults, and UI skin change. Users can freely mix Life Canvas objects and Flow Map objects on the same board.

SECTION 3 — SMART NODE SYSTEM (MOST IMPORTANT NEW FEATURE)
Every object on the canvas — whether it is a photo, text block, sticker, flowchart shape, or habit card — becomes a "Smart Node" that can:
Node Connection System: Users can hover over any object and see four connection points appear (top, bottom, left, right). Clicking and dragging from a connection point draws a connector line to any other object. Connectors are styled as: straight lines, curved bezier lines, elbow/right-angle lines, or animated flowing lines (for showing data flow direction). Each connector line can have a label, an arrowhead style (single arrow, double arrow, none), a color, and a thickness. This turns the canvas into a true mind map engine where ANY content type can be connected to ANY other content type. A photo of your dream house can have a connector to a savings tracker card which connects to a daily habit checkbox which connects to a PDF of your budget plan.
Node Content Panel: Double-clicking any node opens a side panel with tabs: Content (edit the visual), Notes (add rich text notes to this node), Tasks (add checkbox todo items linked to this node), Links (attach URLs, files, PDFs), Media (attach additional images/videos/GIFs to this node's memory bank), History (log of when this node was edited). This node panel is the "memory" of each object on your board.
Node Grouping: Users can select multiple nodes and group them with Ctrl+G. Groups can be collapsed into a single compact card view and expanded back. Groups can be named and color-coded.

SECTION 4 — DAILY PLANNER & HABIT TRACKER MODULE
This module bridges the gap identified in market research — the fatal flaw of all vision board apps is that they inspire but do not drive daily action. Your application must include a built-in daily execution layer.
Daily Planner Card: A draggable widget that can be placed anywhere on the canvas. It contains a date header (auto-set to today, manually changeable), three priority task slots labeled "Most Important Tasks" with checkboxes, an hourly time block schedule from 6 AM to midnight displayed as a compact grid, a "Today's Intention" text field, a mood emoji selector (5 emotions), and a water/habit quick-track row with customizable icons. When a task checkbox is checked, it animates with a satisfying completion animation (confetti burst or checkmark draw). Completed tasks are tracked and accessible via a Calendar View showing daily completion history.
Habit Tracker Widget: A standalone widget users can place on canvas. Displays a 30-day grid (or 7-day week view) with circles for each day. Users tap/click a circle to mark the habit done for that day, filling it with color. Multiple habits can be tracked — each gets its own color. A streak counter shows current consecutive days. Long streaks trigger celebration animations. Users can set the habit name, icon (from emoji picker), color, and frequency (daily, weekdays only, custom days).
Weekly Planning Canvas: A pre-built layout template that users can spawn from the Templates menu. Seven column zones (Mon through Sun) each containing a day card. Users drag tasks, goals, and notes into each day column. A weekly goals section sits at the top spanning all columns. Color coding and priority flags are available.
Monthly Review Card: A spawnable card widget with sections: "What I accomplished", "What I want to change", "Gratitude list" (3 items), "Focus for next month". Can include photos. Archived monthly reviews are accessible from a timeline sidebar.

SECTION 5 — MEMORY MAKER & SCRAPBOOK SYSTEM
This is the feature set designed for users who want to capture and preserve life memories visually — directly competing with and surpassing physical scrapbooking, digital photo albums, and journaling apps.
Memory Card Types: Users can create any of the following memory cards from the toolbar:
Photo Memory Card — Accepts single or multiple photos. Has a title field, date field (defaults to photo EXIF date if available), location tag field, mood tag, and a freeform description. Photos inside the card can be arranged in grid, polaroid stack, or horizontal strip layout. Each photo card has a decorative frame selector with 20+ frame styles (polaroid white border, vintage brown, neon glow, minimalist line, scrapbook torn edge, film strip).
Video Memory Card — Accepts uploaded video files (MP4, MOV, WebM) or YouTube/Vimeo URL embed. Video plays inline within the canvas node. Has same title, date, tag, description fields as photo card. Video thumbnail is customizable.
Journal Entry Card — A rich text editor card with title, date, mood selector, and body text. Supports bold, italic, underline, bullet lists, numbered lists, and inline photo embeds. Font family and size are customizable per card. Background color or texture (paper, linen, grid, dotted) is selectable.
Voice Note Card — Users can record a voice note directly in the app (using browser MediaRecorder API) or upload an audio file. Card displays a waveform visualization, playback controls, title, and date. Voice notes can be attached to any other node type as an additional detail.
PDF Document Card — Users upload a PDF. The card shows the first page as a thumbnail preview. Clicking the card opens a full PDF reader modal with page navigation. The card shows title and page count. Great for attaching research papers, plans, and reference documents to a mind map node.
Meme & GIF Card — Users upload image files or paste GIF URLs. The card renders animated GIFs natively. A text overlay editor allows adding meme-style top and bottom text with customizable font (Impact style default), color, size, and stroke. This is the fun, expressive element that makes the app feel personal and joyful.
Sticker Overlay System — A dedicated sticker library panel containing: 200+ built-in decorative stickers organized into categories (celebration, emotions, nature, food, travel, motivation, tech, animals, seasonal), user-uploadable custom stickers (any PNG with transparency), animated sticker GIFs, emoji-based large stickers. Stickers are placed as floating overlays on top of any canvas area or pinned to specific nodes. Stickers support rotation, scale, and opacity.

SECTION 6 — FLOWCHART & MIND MAP ENGINE (FOR DEVELOPER/PROFESSIONAL MODE)
Mind Map Auto-Layout: Users can select any node and press "M" to designate it as a mind map root. All connected child nodes then arrange themselves automatically using a radial tree layout algorithm. Users can switch between radial, hierarchical top-down, hierarchical left-right, and force-directed layouts. Auto-layout respects user-pinned nodes (nodes the user has manually positioned stay fixed; others flow around them).
Flowchart Shape Library: A comprehensive shape panel in Flow Map mode containing all standard flowchart symbols: Process/Action (rectangle), Decision (diamond), Start/End (rounded rectangle or oval), Data/I-O (parallelogram), Document (rectangle with wavy bottom), Multi-Document (stacked wavy rectangles), Database (cylinder), Cloud (cloud shape), Storage (trapezoid), Manual Input (trapezoid slanted top), Connector (small circle), Off-Page Connector (pentagon), Swimlane divider lines. All shapes are resizable, recolorable, and accept text labels. Shapes snap to a grid when a grid is enabled.
Smart Connector Routing: When drawing connectors between flowchart shapes, the connector automatically routes around other shapes instead of crossing through them. Users can manually add waypoints (control points) to redirect connector paths. Connectors remain attached to their source/target nodes when those nodes are moved.
Code Block Node: A special node type for developers. Contains a Monaco-style code editor (using CodeMirror via CDN) with syntax highlighting for JavaScript, Python, TypeScript, HTML, CSS, SQL, JSON, and plain text. The code block has a language selector dropdown, copy-to-clipboard button, and a title. Code blocks can be connected via connectors to other nodes to show code relationships (e.g., a function block connected to an API endpoint card connected to a database shape).
API Endpoint Card: A specialized card for developers documenting APIs. Has fields for: Method (GET/POST/PUT/DELETE displayed as colored badge), Endpoint URL, Request body (code block), Response body (code block), Status codes. Multiple endpoint cards connected with arrows form a visual API documentation map.
Component/Architecture Box: Large container boxes with dashed or solid borders for grouping related elements into system components. Has a header with component name and icon. Can be nested. Great for cloud architecture diagrams, system design, and microservices mapping.

SECTION 7 — MULTIMEDIA LIBRARY & ASSET MANAGEMENT
Unified Media Library Panel: A slide-out panel from the right side of the screen that acts as the user's personal asset library. It has tabs for: Photos (all uploaded images, sortable by date/name, searchable), Videos, Audio, GIFs, PDFs, Stickers, Icons.
Built-in Icon Library: 500+ SVG icons organized into categories: Technology (programming languages, frameworks, cloud providers, tools), Business (charts, money, office), Communication (chat, email, social), Nature, Travel, Food, Fitness, Education. Icons are rendered as scalable SVG nodes on the canvas, colorable to any hex value.
Unsplash Integration: A search field in the media library that queries the free Unsplash API for high-quality stock photos. Users search by keyword and results appear as a grid. Clicking a result adds it to the canvas. Attribution is automatically handled via a small watermark or caption.
GIF Search via Giphy: A GIF search tab in the media library powered by the Giphy public API. Users search and preview GIFs, click to add animated GIFs to the canvas as memory cards or decorative overlays.
Asset Tagging & Search: Every uploaded asset can be tagged with user-defined labels. The media library search bar finds assets by filename, tag, or date. Bulk-select mode allows moving multiple assets to canvas at once.
Drag from Library to Canvas: Any asset in the library panel can be dragged directly onto the canvas. On drop, a selection popup appears asking which card type to create: plain image, photo memory card, meme card, or decorative overlay.

SECTION 8 — TEMPLATES & WORKSPACE PRESETS
Users should not start with a blank canvas unless they want to. Provide a Templates Gallery accessible from the home screen with the following template categories:
Life Planning Templates: Annual Vision Board (year overview with 12 month zones), Bucket List Board (categories: travel, career, relationships, health, skills, adventures), Dream Life Collage (aesthetic mood board starter with placeholder zones), New Year Goals Map (radial mind map from central "2026 Goals" node with branches for each life area), Gratitude Journal Board (daily/weekly gratitude tracking layout).
Professional Templates: Software Architecture Diagram (with cloud, server, database, client shapes pre-placed), User Story Map (swimlane template for product teams), Sprint Board (Kanban-style with Todo/In Progress/Done columns), API Documentation Map (endpoint cards pre-formatted), Competitive Analysis Board (grid template for comparing competitors), Business Model Canvas (nine-block standard business model layout), SWOT Analysis (four-quadrant diagram).
Developer Mindmap Templates: Tech Stack Planner (central node "My Stack" with branches for Frontend/Backend/Database/DevOps/Testing), Learning Roadmap (hierarchical map for skill trees), Project Architecture (boxes for services with connector arrows), Code Review Checklist Board (checklist cards with best practices categories).
Education Templates: Study Mind Map (topic-centered with subject branches and note cards), Book Summary Board (chapters as nodes with key quote cards), Research Paper Planner (sections: Introduction, Literature Review, Methodology, Results, Conclusion as connected cards), Exam Preparation Board (subject topics with color-coded priority tags).
Memory & Scrapbook Templates: Travel Memory Board (trip name header, photo zones for each day, location tags, highlight cards), Year in Review Board (monthly grid with photo and highlight for each month), Relationship Anniversary Board (timeline of memories from first meeting onward), Baby/Family Memory Board (milestone tracker with photo slots).
Each template loads instantly as a pre-populated canvas. All template content is editable/deletable. Users can save any current canvas state as their own custom template.

SECTION 9 — SMART PERSISTENCE & DATA MANAGEMENT
The single most common complaint found in market research across every vision board app is DATA LOSS. Users invest hours creating boards and then lose everything. This must never happen in your application.
Auto-Save Architecture: Every canvas change triggers a debounced save (500ms after last change). Saves are written to IndexedDB for large data and localStorage for metadata. A "Last saved: 2 minutes ago" indicator is always visible in the top bar. On app load, if unsaved data is detected (e.g., from a previous crash), a banner appears offering to restore.
Version History: Every save creates a snapshot entry. Users can access version history from the File menu. A sidebar lists snapshots with timestamps. Clicking any snapshot shows a preview and a "Restore this version" button. Keep up to 50 versions per canvas (older ones pruned automatically with a warning).
Export System: Export current canvas as PNG (full resolution, choose DPI: 150/300/600), Export as PDF (paginated by sections or single page), Export as SVG (for developer diagrams), Export as JSON (canvas data file for re-import), Print mode with paper size selector (A4, Letter, A3), Export selected nodes only. All exports are processed client-side with no server upload required.
Import System: Import a previously exported JSON canvas file. Import merges or replaces (user chooses). Import images and PDFs via drag-and-drop onto the canvas or via the file picker.
Board Management Home Screen: When the app opens, users see a Board Gallery — a grid of thumbnail previews of all their saved canvases. Each board shows: name, last edited date, node count, and a preview thumbnail. From here users can Create New Board, Open existing, Duplicate, Rename, or Delete. A search bar filters boards by name. Boards can be organized into folders.

SECTION 10 — UI/UX DESIGN SYSTEM UPGRADE
The current UI needs a complete visual redesign for Phase 2 to be competitive with premium apps.
Design Language: Adopt a glassmorphism design system — semi-transparent frosted glass panels with subtle backdrop blur, soft box shadows, rounded corners (16px radius on panels, 8px on buttons), and a depth-layered feel. The toolbar is a floating glass pill at the bottom center. Side panels slide in from edges with smooth spring animations. Tooltips appear on hover with 300ms delay.
Color Themes: Six built-in themes the user selects from Settings: Aurora (dark background with purple/teal accent glows — the default premium look), Daylight (light beige/white with warm amber accents), Ocean (deep navy with cyan highlights), Forest (dark green tones, natural aesthetic), Monochrome (pure black/white/gray professional), Candy (bright pink/purple/yellow playful — for the personal vision board users). The selected theme applies to all UI chrome (toolbar, panels, cards) but does NOT override user's canvas background color.
Typography System: Provide a font picker with 30 fonts loaded via Google Fonts CDN grouped as: Display/Heading fonts (for titles), Body/Reading fonts (for text content), Handwriting/Script fonts (for personal journaling aesthetic), Monospace fonts (for code blocks and developer diagrams). Each text node remembers its own font independently.
Animation & Micro-interactions: Node creation animates with a pop-in scale effect. Deletion animates with a dissolve shrink. Connection drawing has a subtle animated dash while being drawn. Sticker placement bounces. Habit checkbox completion triggers a confetti particle burst (using a lightweight canvas-based particle system, no external library). Drag reordering of list items has smooth interpolated position transitions. Mode switching (Life Canvas / Flow Map) triggers a full-screen ripple transition emanating from the switch button.
Keyboard Shortcuts System: A comprehensive keyboard shortcut system must be implemented and documented in a Help overlay (press ? to open). Shortcuts: Ctrl+Z undo, Ctrl+Y redo, Ctrl+A select all, Ctrl+G group selection, Ctrl+D duplicate, Delete/Backspace delete selected, Ctrl+S save, Ctrl+E export, T add text node, I add image, N add note card, H add habit tracker, F add flowchart shape, C toggle connector drawing mode, Space+drag pan canvas, Ctrl+0 fit canvas to window, Ctrl+1 reset zoom to 100%, M activate mind map layout on selected, Escape deselect all / close panels.

SECTION 11 — SEARCH & FILTER SYSTEM
As canvases grow large, users need powerful navigation tools.
Global Canvas Search: A search bar (Ctrl+F shortcut) that searches across all text content in all nodes — titles, body text, note text, task text, tags. Results appear as a list of matching nodes. Clicking a result flies the camera to that node and highlights it with a pulse animation. Search works instantly using a client-side full-text index updated on every save.
Filter by Type: A filter bar that shows/hides objects by type — toggle visibility of: Photos, Videos, Text nodes, Habit cards, Planner cards, Flowchart shapes, Stickers, Connectors. Useful for focusing on specific content during review sessions.
Tag System: Users can add hashtag-style tags to any node (#goal, #urgent, #memory, #work, #personal). A Tag Cloud panel shows all used tags with size indicating frequency. Clicking a tag filters the canvas to show only tagged nodes. Tags can be colored.
Sort & Organize Mode: A special mode where the canvas enters a grid-layout view showing all nodes as equal-size cards in a sorted list (sort by: date created, date modified, name, type, tag). From this view users can bulk-tag, bulk-move to sections, or bulk-delete. Exiting this mode returns to the freeform canvas.

SECTION 12 — COLLABORATION & SHARING (BASIC PHASE 2 VERSION)
Full real-time collaboration is complex; implement a simplified but useful sharing system for Phase 2.
Shareable Read-Only Link: Users can generate a public URL for any canvas. Anyone with the link can view the canvas in a read-only mode (no editing). The canvas renders fully including all media, connections, and cards. A "Made with Vision Board" watermark appears in the bottom corner of shared views.
Export to Social: A specialized export that renders the canvas (or a selected rectangular region) at 1080x1080px (Instagram square), 1080x1920px (Instagram/TikTok story), or 1200x628px (Twitter/LinkedIn post) formats. The rendered image is downloaded directly. This feature unlocks the viral loop — every user who exports and posts their vision board advertises the app.
Duplicate & Fork: A "Duplicate this board" option that creates an exact copy of the canvas. Useful for creating variations of templates or backing up before major changes.

SECTION 13 — ONBOARDING FLOW
New users must be delighted from the first second, not overwhelmed.
Welcome Screen: On first launch, a full-screen welcome with the app name, a short tagline ("Your ideas, your life — all in one place"), and two large buttons: "Start with a Template" and "Start Blank". No account required, no email gate, no paywall on first launch — let them experience value before any monetization prompt.
Interactive Tutorial: If user selects "Start Blank", a gentle guided overlay highlights key UI elements one at a time with a spotlight effect and tooltip: "This is your canvas — infinite space for your ideas" → "Use this toolbar to add photos, text, and stickers" → "Connect anything to anything with these arrows" → "Your work saves automatically". Tutorial can be dismissed at any time with a Skip button. Tutorial can be re-accessed from Help menu.
Template Onboarding Path: If user selects "Start with a Template", a full-screen template gallery opens. Templates are organized in tabs: Personal, Professional, Developer, Education. Each template shows a screenshot thumbnail, title, description, and estimated setup time. Selecting a template loads it instantly with a "This template is yours — edit anything" confirmation toast.

SECTION 14 — PERFORMANCE & TECHNICAL SPECIFICATIONS
Canvas Rendering Performance: Implement object-level caching using Fabric.js's built-in cache system. Set objectCaching: true on all static objects. Only re-render dirty objects on each frame. Target 60 FPS on canvas interactions on a mid-range device (2-core CPU, integrated GPU).
Virtual DOM for Node Panels: The node content panels (Notes, Tasks, Links tabs) must be rendered as React components with proper memoization. Use React.memo and useCallback extensively to prevent re-renders.
Lazy Loading Media: Images and videos on the canvas are lazy-loaded based on viewport proximity. Objects more than 500px outside the viewport are not rendered as pixels — their placeholder bounding boxes are drawn instead. When the user pans toward them, they load progressively.
File Upload Handling: All uploads are processed client-side. Images are compressed before adding to canvas using the browser Canvas API (resize to max 2000px longest side, JPEG quality 0.85). Videos are not compressed (too heavy for browser). PDFs are handled via PDF.js loaded from CDN. Audio is stored as ArrayBuffer in IndexedDB.
Technology Stack (Maintaining Existing + Upgrades):

React 18 (existing, keep)
Fabric.js 5.3.1 (existing, extend with custom classes for Smart Nodes)
TailwindCSS CDN (existing, keep)
Font Awesome 6 (existing, keep, supplement with custom SVG icons)
Add CodeMirror 6 via CDN for code block syntax highlighting
Add PDF.js via CDN for PDF preview in cards
Add Rough.js via CDN for hand-drawn style connectors (optional developer mode aesthetic)
IndexedDB via idb library (tiny, CDN available) for robust client-side persistence
Google Fonts via CSS import for expanded typography


SECTION 15 — COMPLETE FILE STRUCTURE FOR PHASE 2
Expand the existing file structure to accommodate all new modules:
index.html (upgrade: add new CDN imports, update meta tags)

/components/
  FloatingToolbar.js (upgrade: dual-mode toolbar with Life/Flow switch)
  TextTool.js (upgrade: 30 fonts, text effects)
  DrawingTool.js (existing)
  ShapeTool.js (upgrade: add flowchart shapes library)
  ColorPicker.js (existing)
  BackgroundPicker.js (upgrade: add texture options)
  MediaLibrary.js (upgrade: full asset manager with tabs)
  Canvas.js (upgrade: infinite canvas with viewport culling)
  ModeSwitch.js (NEW: Life Canvas / Flow Map toggle)
  NodePanel.js (NEW: side panel for node Notes/Tasks/Links)
  ConnectorTool.js (NEW: smart connector drawing)
  HabitTracker.js (NEW: habit tracking widget)
  DailyPlanner.js (NEW: daily planner card)
  MemoryCard.js (NEW: photo/video/journal/meme card system)
  StickerLibrary.js (NEW: sticker panel with built-in and custom)
  Minimap.js (NEW: navigator minimap)
  TemplateGallery.js (NEW: template selection screen)
  BoardGallery.js (NEW: home screen board manager)
  SearchPanel.js (NEW: canvas search and filter)
  ExportModal.js (NEW: export options modal)
  VersionHistory.js (NEW: version snapshot browser)
  FlowchartShapes.js (NEW: all standard flowchart symbols)
  CodeBlock.js (NEW: code editor node with syntax highlight)
  GifSearch.js (NEW: Giphy search panel)
  UnsplashSearch.js (NEW: Unsplash photo search panel)
  OnboardingOverlay.js (NEW: first-time user tutorial)
  TagSystem.js (NEW: tag creation, filtering, tag cloud)
  SectionTool.js (NEW: named canvas sections/zones)
  Toolbar.js (existing, refactor into FloatingToolbar)
  ThemeSelector.js (upgrade: six themes with glassmorphism)
  KeyboardShortcuts.js (NEW: global shortcut handler + help modal)

/utilities/
  fabricHelpers.js (upgrade: virtual canvas, culling, smart nodes)
  templateHelpers.js (upgrade: all 15+ templates)
  storageHelpers.js (NEW: IndexedDB persistence layer)
  exportHelpers.js (NEW: PNG/PDF/SVG/JSON export logic)
  mediaHelpers.js (NEW: image compression, file handling)
  connectorHelpers.js (NEW: connector routing algorithm)
  searchHelpers.js (NEW: full-text index and search)
  tagHelpers.js (NEW: tag management)
  animationHelpers.js (NEW: micro-interaction definitions)
  layoutHelpers.js (NEW: auto-layout algorithms for mind maps)

/styles/
  main.css (upgrade: CSS variables for all six themes)
  toolbar.css (upgrade: glassmorphism floating toolbar)
  canvas.css (upgrade: infinite canvas styles)
  panels.css (NEW: side panel and modal styles)
  cards.css (NEW: all card type styles)
  animations.css (NEW: all keyframe animations)
  themes.css (NEW: six complete theme variable sets)

SECTION 16 — PRIORITIZED IMPLEMENTATION ORDER
Implement features in this exact order to ensure each phase is usable:
Sprint 1 — Foundation (Do First):
Infinite canvas with pan/zoom/minimap. Auto-save to IndexedDB. Board Gallery home screen. Basic node connection (click drag to draw connector line). Mode Switch button (Life/Flow) with toolbar change. Version history with 10 snapshots.
Sprint 2 — Core Content Types:
Smart Node panel (Notes + Tasks tabs). Photo Memory Card with polaroid/grid layouts. Journal Entry Card with rich text. Habit Tracker widget. Daily Planner card. Sticker library (100+ built-in stickers). Expanded shape library with all flowchart symbols.
Sprint 3 — Media & Assets:
Video card (upload + YouTube embed). PDF document card with preview. GIF search (Giphy API). Unsplash photo search. Voice Note card (record in browser). Meme card with text overlay editor. Code Block node with syntax highlighting.
Sprint 4 — Templates & Polish:
15 templates across all categories. Full onboarding flow. All six color themes. Keyboard shortcuts system. Global search. Tag system. Export modal (PNG, PDF, JSON, social sizes). Section zones with labels.
Sprint 5 — Professional Layer:
Auto mind map layout algorithm. Smart connector routing (avoids overlaps). API endpoint card. Component architecture box. UML swimlane dividers. Shareable read-only links. Export to social media sizes.

SECTION 17 — SPECIFIC UI DETAILS FOR LIFE CANVAS MODE TOOLBAR
The floating toolbar in Life Canvas mode must show exactly these tools in this order, as circular icon buttons arranged in a pill shape:

Select (cursor icon) — select and move objects
Photo/Video (camera icon) — open media picker
Text (T icon) — add text node
Journal (book icon) — add journal entry card
Habit (checkmark circle icon) — add habit tracker
Planner (calendar icon) — add daily planner card
Sticker (star icon) — open sticker library panel
GIF (gif text icon) — open GIF search
Draw (pencil icon) — freehand drawing
Connect (link chain icon) — draw connector between nodes
Shape (shapes icon) — basic shapes
Background (palette icon) — change canvas background
Erase (eraser icon) — delete selected
More (dots icon) — opens overflow menu with: Export, Templates, Search, Version History, Settings


SECTION 18 — SPECIFIC UI DETAILS FOR FLOW MAP MODE TOOLBAR
The floating toolbar in Flow Map mode shows:

Select (cursor)
Process Rectangle (filled rectangle)
Decision Diamond (diamond shape)
Start/End (rounded rect)
Data Parallelogram
Database Cylinder
Document Shape
Cloud Shape
Text Label
Code Block (code brackets icon)
Connect (arrow icon) — smart connector
Swimlane Divider (horizontal lines icon)
API Card (api text icon)
Component Box (outer box with inner elements icon)
Sticky Note (small square icon — for quick annotations on diagrams)
More (dots) — overflow: Grid snap toggle, Auto-layout, Align tools, Export as SVG, Export as PNG


SECTION 19 — MEMORY CARD VISUAL SPECIFICATION
Photo Memory Card visual layers (bottom to top):
Layer 1: Card background — white or chosen color
Layer 2: Decorative frame border (polaroid white, vintage, etc.)
Layer 3: Photo(s) arranged in selected layout (single, 2-up, 3-up grid, horizontal strip)
Layer 4: Title text overlay at top or bottom (font: handwriting style default)
Layer 5: Date badge (small pill in corner)
Layer 6: Location tag (pin icon + text)
Layer 7: Mood emoji (floating in corner)
Layer 8: Sticker overlays (user-placed decorative stickers on top of photo)
Layer 9: Drawn annotations (if user used pen tool over this card)
All layers are independently movable/togglable when the card is in edit mode (double-click to enter edit mode, click outside to exit).

SECTION 20 — CONNECTOR VISUAL STYLES
Users can select connector style from a mini-toolbar that appears when a connector is selected:
Line Type: Straight / Curved Bezier / Right-Angle Elbow / Organic (Rough.js hand-drawn style)
Arrowhead Start: None / Arrow / Open Arrow / Diamond / Circle
Arrowhead End: None / Arrow / Open Arrow / Diamond / Circle
Color: Standard color picker
Thickness: 1px / 2px / 3px / 5px slider
Style: Solid / Dashed / Dotted
Animation: None / Flowing Dash (data flow indicator) / Pulse
Label: Optional text label that floats at the midpoint of the connector, editable by double-clicking

FINAL SUMMARY — WHAT THIS BUILDS
You are building a single browser-based application that replaces all of these apps simultaneously for a single user:
Miro (infinite canvas, connectors, diagrams) + Notion (structured notes, tasks, databases) + Pinterest (visual inspiration collection) + Day One (memory journaling with photos) + Habitica (habit tracking) + Figma (professional design canvas) + XMind (mind mapping) + Canva (visual creation) + Giphy (GIF access) + Unsplash (photo access) + Todoist (task management) — all in one place, all working together, all saved locally without a subscription, all exportable.
The positioning statement: "Everything your mind creates — planned, remembered, and connected — in one infinite canvas."
The users who need this most: creative professionals who are also personal planners, developers who also journal, students who also goal-set, entrepreneurs who think visually. This is the 20-40 age bracket of digital natives who use 12 different apps to manage what should live in one place. Build the one place.

Prompt generated for Trickle AI Phase 2 implementation. Market research based on analysis of Miro, Ayoa, XMind, MindMeister, Vizzy, Dreamer, Why Vision Board, Milanote, ClickUp, MindManager, and 200+ user reviews. Mind mapping software market projected at $5.5B by 2035 (CAGR 11.2%). Primary differentiation: unified Life Canvas + Flow Map dual-mode on infinite canvas with full multimedia smart nodes.
