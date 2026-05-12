/**
 * Book Component
 *
 * A 3D-styled interactive book cover component built with React and Tailwind CSS.
 * Combines cover, spine, back cover, title, description, and optional child content
 * into one cohesive animated component.
 *
 * Features:
 * - Realistic 3D book rendering using CSS transforms
 * - Interactive rotation on hover (rotateY animation)
 * - Front, spine, and back cover with gradients and shadows
 * - Title and description built into the front cover
 * - Configurable colors, sizes, radius, shadow strength, and animation duration
 * - Dark mode friendly (dynamic shadow colors)
 *
 * Props:
 * - className?: string
 *   Additional custom CSS classes for the root container.
 *
 * - duration?: number
 *   Transition duration in ms for the hover rotation (default: 1000).
 *
 * - color?: keyof BOOK_COLOR_MAP
 *   Gradient color theme for the book (default: "zinc").
 *   Available: slate, gray, zinc, neutral, stone, red, orange, amber, yellow,
 *              lime, green, emerald, teal, cyan, sky, blue, indigo, violet,
 *              purple, fuchsia, pink, rose.
 *
 * - isStatic?: boolean
 *   If true, book stays rotated (static angle). If false, rotates on hover (default: false).
 *
 * - size?: keyof BOOK_SIZE_MAP
 *   Controls book width and spine translation (default: "md").
 *   Sizes: sm, md, lg, xl.
 *
 * - radius?: keyof BOOK_RADIUS_MAP
 *   Border radius for rounded corners (default: "md").
 *   Sizes: sm, md, lg, xl.
 *
 * - shadowSize?: keyof BOOK_SHADOW_SIZE_MAP
 *   Shadow depth for the back cover (default: "lg").
 *
 * - title?: string
 *   Optional book title displayed on the front cover.
 *
 * - description?: string
 *   Optional short description displayed under the title.
 *
 * - children?: React.ReactNode
 *   Additional content rendered on the front cover (e.g., buttons, icons).
 *
 * Technical Details:
 * - Uses CSS perspective for 3D rendering (`perspective: 800px`).
 * - Front and back covers use gradient backgrounds (`bg-gradient-to-tr`).
 * - Spine is a rotated white strip with subtle linear gradient.
 * - Shadow and gradient colors are theme-driven via mapping constants.
 * - Dark mode uses CSS variable `--shadowColor` for consistent styling.
 *
 * Example Usage:
 * ```tsx
 * <Book
 *   title="The Great Book"
 *   description="A journey through React and Tailwind magic."
 *   color="emerald"
 *   size="lg"
 * >
 *   <button className="mt-4 px-3 py-1 rounded bg-white/20 text-sm">
 *     Read More
 *   </button>
 * </Book>
 * ```
 *
 * @dependencies
 * - React: Core React library for component functionality
 * - Tailwind CSS: Required for utility classes and responsive design
 *   Ensure Tailwind is configured with gradient, transform, and shadow utilities
 *
 * @performance
 * - Uses CSS 3D transforms for hardware acceleration
 * - Memoized gradient computation for optimal re-renders
 * - Smooth transitions with configurable duration
 * - Minimal DOM manipulation for better performance
 *
 * Browser Compatibility:
 * - Works in all modern browsers supporting CSS 3D transforms
 * - Requires Tailwind CSS for utility classes
 *
 * Accessibility:
 * - Semantic HTML for title and description
 * - Supports additional accessible content via children
 */
function Book({
  className,
  duration = 1000,
  color = "zinc",
  isStatic = false,
  size = "md",
  radius = "md",
  shadowSize = "lg",
  title,
  description,
  children,
}) {
  function clsx(...inputs) {
    return inputs.flat().filter(Boolean).join(" ");
  }
  function cn(...inputs) {
    return clsx(inputs);
  }

  // 常量映射
  const BOOK_RADIUS_MAP = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
  };

  const BOOK_SIZE_MAP = {
    sm: { width: "180px", spineTranslation: "152px" },
    md: { width: "220px", spineTranslation: "192px" },
    lg: { width: "260px", spineTranslation: "232px" },
    xl: { width: "300px", spineTranslation: "272px" },
  };

  const BOOK_SHADOW_SIZE_MAP = {
    sm: "-5px 0 15px 5px var(--shadowColor)",
    md: "-7px 0 25px 7px var(--shadowColor)",
    lg: "-10px 0 35px 10px var(--shadowColor)",
    xl: "-12px 0 45px 12px var(--shadowColor)",
  };

  const BOOK_COLOR_MAP = {
    slate: { from: "from-slate-900", to: "to-slate-700" },
    gray: { from: "from-gray-900", to: "to-gray-700" },
    zinc: { from: "from-zinc-900", to: "to-zinc-700" },
    neutral: { from: "from-neutral-900", to: "to-neutral-700" },
    stone: { from: "from-stone-900", to: "to-stone-700" },
    red: { from: "from-red-900", to: "to-red-700" },
    orange: { from: "from-orange-900", to: "to-orange-700" },
    amber: { from: "from-amber-900", to: "to-amber-700" },
    yellow: { from: "from-yellow-900", to: "to-yellow-700" },
    lime: { from: "from-lime-900", to: "to-lime-700" },
    green: { from: "from-green-900", to: "to-green-700" },
    emerald: { from: "from-emerald-900", to: "to-emerald-700" },
    teal: { from: "from-teal-900", to: "to-teal-700" },
    cyan: { from: "from-cyan-900", to: "to-cyan-700" },
    sky: { from: "from-sky-900", to: "to-sky-700" },
    blue: { from: "from-blue-900", to: "to-blue-700" },
    indigo: { from: "from-indigo-900", to: "to-indigo-700" },
    violet: { from: "from-violet-900", to: "to-violet-700" },
    purple: { from: "from-purple-900", to: "to-purple-700" },
    fuchsia: { from: "from-fuchsia-900", to: "to-fuchsia-700" },
    pink: { from: "from-pink-900", to: "to-pink-700" },
    rose: { from: "from-rose-900", to: "to-rose-700" },
  };

  const computedGradient = React.useMemo(
    () => BOOK_COLOR_MAP[color] || BOOK_COLOR_MAP.zinc,
    [color]
  );

  return (
    <div
      className={cn(
        "z-10 group [perspective:800px] w-min [--shadowColor:#bbb] dark:[--shadowColor:#111]",
        className
      )}
    >
      <div
        style={{
          width: BOOK_SIZE_MAP[size].width,
          transition: `transform ${duration}ms ease`,
        }}
        className={cn(
          "relative aspect-[3/4] [transform-style:preserve-3d]",
          isStatic
            ? "[transform:rotateY(-30deg)]"
            : "[transform:rotateY(0deg)] group-hover:[transform:rotateY(-30deg)]",
          BOOK_RADIUS_MAP[radius]
        )}
      >
        {/* Front cover */}
        <div
          className={cn(
            "absolute inset-y-0 overflow-hidden size-full left-0 text-white flex flex-col justify-end p-6 bg-gradient-to-tr",
            computedGradient.from,
            computedGradient.to,
            BOOK_RADIUS_MAP[radius]
          )}
          style={{
            transform: "translateZ(25px)",
            boxShadow: "5px 5px 20px var(--shadowColor)",
          }}
        >
          {/* Glossy highlight */}
          <div
            className="absolute left-0 top-0 h-full"
            style={{
              minWidth: "8.2%",
              background:
                "linear-gradient(90deg, hsla(0,0%,100%,0), hsla(0,0%,100%,0) 12%, hsla(0,0%,100%,.25) 29.25%, hsla(0,0%,100%,0) 50.5%, hsla(0,0%,100%,0) 75.25%, hsla(0,0%,100%,.25) 91%, hsla(0,0%,100%,0)), linear-gradient(90deg, rgba(0,0,0,.03), rgba(0,0,0,.1) 12%, transparent 30%, rgba(0,0,0,.02) 50%, rgba(0,0,0,.2) 73.5%, rgba(0,0,0,.5) 75.25%, rgba(0,0,0,.15) 85.25%, transparent)",
              opacity: "0.2",
            }}
          ></div>
          <div className="pl-1">
            {title && (
              <h1 className="font-bold select-none mt-3 mb-1 text-balance">
                {title}
              </h1>
            )}
            {description && (
              <p className="select-none text-xs/relaxed">{description}</p>
            )}
            {children}
          </div>
        </div>

        {/* Spine */}
        <div
          className="absolute left-0 bg-white"
          style={{
            top: "3px",
            bottom: "3px",
            width: "48px",
            transform: `translateX(${BOOK_SIZE_MAP[size].spineTranslation}) rotateY(90deg)`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,1) 50%, rgba(249,249,249,1) 50%)",
          }}
        ></div>

        {/* Back cover */}
        <div
          className={cn(
            "absolute inset-y-0 overflow-hidden size-full left-0 text-white flex flex-col justify-end p-6 bg-gradient-to-tr",
            computedGradient.from,
            computedGradient.to,
            BOOK_RADIUS_MAP[radius]
          )}
          style={{
            transform: "translateZ(-25px)",
            boxShadow: BOOK_SHADOW_SIZE_MAP[shadowSize],
          }}
        ></div>
      </div>
    </div>
  );
}