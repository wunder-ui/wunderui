"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Badge } from "./badge"

function Tabs({
  className,
  orientation = "horizontal",
  onValueChange,
  ...props
}: TabsPrimitive.Root.Props) {
  // The panel enters with a short fade only once the user has switched tabs: the first paint
  // (page load, LCP) never fades. Set on a change through the tabs or a change of a controlled value.
  const [switched, setSwitched] = React.useState(false)
  const lastValue = React.useRef(props.value)
  React.useEffect(() => {
    if (lastValue.current !== props.value) {
      lastValue.current = props.value
      setSwitched(true)
    }
  }, [props.value])
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-switched={switched ? "" : undefined}
      onValueChange={(value, details) => {
        setSwitched(true)
        onValueChange?.(value, details)
      }}
      // Passed on as well, so Base UI knows it too: the arrow keys follow the
      // axis (↑/↓ when vertical), the list says aria-orientation, and the
      // indicator measures the right edge.
      orientation={orientation}
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-4 data-horizontal:flex-col data-vertical:flex-row data-vertical:items-start data-vertical:gap-4",
        className
      )}
      {...props}
    />
  )
}

/**
 * Two looks, both straight from the Figma Tab Bar page, horizontal or — with
 * `orientation="vertical"` on Tabs — stacked as a side navigation next to the
 * panel:
 *
 * - `default` is the "Tab Button" row — every tab is its own bordered button
 *   and the active one fills with the indigo tint. No track behind them.
 * - `line` is "Tab Item" — bare labels with an indigo underline under the
 *   active one, the shape that sits above a page's content.
 *
 * Vertical: `default` stacks full-width buttons with the label at the start;
 * `line` draws a rail on the left with the indicator gliding along it.
 *
 * The pill-in-a-grey-track control is a different component in Figma
 * ("Segmented Control") and a different one here: `Segment`.
 */
// Too many tabs for the width (a phone): the row scrolls sideways instead of
// pushing the page wider.
const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit max-w-full items-center text-muted-foreground data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:[scrollbar-width:none] data-[orientation=horizontal]:[&::-webkit-scrollbar]:hidden [&>[data-slot=tabs-trigger]]:shrink-0 data-[orientation=vertical]:h-fit data-[orientation=vertical]:shrink-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  {
    variants: {
      variant: {
        // The row scrolls sideways (overflow-x clips the other axis too), so the 2 px focus ring of a
        // bordered tab needs room: 2 px of padding on every side, taken back with a -2 px margin and
        // content-box sizing, so the row keeps the exact height and width it had.
        default: "gap-2 data-[orientation=horizontal]:m-[-2px] data-[orientation=horizontal]:box-content data-[orientation=horizontal]:p-[2px] data-[orientation=vertical]:gap-1",
        // Horizontal: a 1 px grey baseline under the whole row (Figma Tab Bar),
        // drawn as an inset shadow so it stays inside the scroll box and the
        // 2 px indicator, painted above it, covers it: one line, no gap.
        line: "gap-6 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:shadow-[inset_0_-1px_0_var(--border)] data-[orientation=vertical]:gap-0 data-[orientation=vertical]:border-s data-[orientation=vertical]:border-border",
      },
      // The Button heights, from the density tokens: compact 32/36/40,
      // data-density="comfortable" 36/40/44 (Figma Tab Button regular/medium/large).
      size: {
        // Horizontal: the row has the height and every tab fills it.
        // Vertical: each tab takes the height itself (--tab-h).
        sm: "[--tab-h:var(--control-sm)] data-[orientation=horizontal]:h-(--tab-h) [&_[data-slot=tabs-trigger]]:text-sm",
        md: "[--tab-h:var(--control-md)] data-[orientation=horizontal]:h-(--tab-h) [&_[data-slot=tabs-trigger]]:text-sm",
        lg: "[--tab-h:var(--control-lg)] data-[orientation=horizontal]:h-(--tab-h) [&_[data-slot=tabs-trigger]]:text-sm",
      },
      shape: {
        rounded: "[&_[data-slot=tabs-trigger]]:rounded-md",
        pill: "[&_[data-slot=tabs-trigger]]:rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "sm",
      shape: "rounded",
    },
  }
)

// wrap: a horizontal row breaks onto more rows instead of scrolling sideways (phones). Every tab keeps the row
// height (--tab-h); the line variant's rows sit flush, so its grey baseline stays under the last row.
const TABS_WRAP =
  "data-[orientation=horizontal]:h-auto data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:overflow-visible data-[variant=line]:data-[orientation=horizontal]:gap-y-0"

// overflow="fade": the row keeps scrolling sideways (no scrollbar); the edge with more tabs behind it fades into
// transparent (mask-image), and a clicked or focused tab is scrolled fully into view with the fade width as margin.
const TABS_FADE_WIDTH = 28

function tabsFadeMask(start: boolean, end: boolean) {
  if (!start && !end) return undefined
  const from = start ? `transparent 0, black ${TABS_FADE_WIDTH}px` : "black 0"
  const to = end ? `black calc(100% - ${TABS_FADE_WIDTH}px), transparent 100%` : "black 100%"
  return `linear-gradient(to right, ${from}, ${to})`
}

function TabsList({
  className,
  variant = "default",
  size = "sm",
  shape = "rounded",
  wrap = false,
  overflow,
  children,
  style,
  onScroll,
  onFocus,
  onClick,
  ref,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    /** A horizontal row of tabs wraps onto more rows when it is wider than its container, instead of scrolling sideways. */
    wrap?: boolean
    /**
     * `fade`: the row scrolls sideways without a scrollbar (as it does by default) and the edge that has more tabs behind
     * it fades into transparent. A clicked or focused tab scrolls fully into view (smooth, instant with reduced motion).
     * Ignored with `wrap` or `orientation="vertical"`. Default: unset.
     */
    overflow?: "fade"
  }) {
  const fade = overflow === "fade" && !wrap
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const [edges, setEdges] = React.useState({ start: false, end: false })
  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
    },
    [ref]
  )

  const updateEdges = React.useCallback(() => {
    const list = listRef.current
    if (!list) return
    const horizontal = list.getAttribute("data-orientation") !== "vertical"
    const start = horizontal && list.scrollLeft > 1
    const end = horizontal && list.scrollLeft + list.clientWidth < list.scrollWidth - 1
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }))
  }, [])

  const reveal = React.useCallback((tab: HTMLElement) => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) return
    const left = tab.offsetLeft - TABS_FADE_WIDTH
    const right = tab.offsetLeft + tab.offsetWidth + TABS_FADE_WIDTH - list.clientWidth
    const target = left < list.scrollLeft ? left : right > list.scrollLeft ? right : null
    if (target === null) return
    const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    list.scrollTo({ left: Math.max(0, target), behavior: reduced ? "auto" : "smooth" })
  }, [])

  React.useLayoutEffect(() => {
    if (!fade) {
      setEdges((e) => (e.start || e.end ? { start: false, end: false } : e))
      return
    }
    const list = listRef.current
    if (!list) return
    updateEdges()
    const selected = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    if (selected && list.scrollWidth > list.clientWidth) {
      const left = selected.offsetLeft - TABS_FADE_WIDTH
      const right = selected.offsetLeft + selected.offsetWidth + TABS_FADE_WIDTH - list.clientWidth
      if (left < list.scrollLeft) list.scrollLeft = Math.max(0, left)
      else if (right > list.scrollLeft) list.scrollLeft = right
    }
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateEdges) : null
    observer?.observe(list)
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer?.observe(tab))
    return () => observer?.disconnect()
  }, [fade, React.Children.count(children), updateEdges])

  const mask = fade ? tabsFadeMask(edges.start, edges.end) : undefined
  const revealTab = (event: React.SyntheticEvent) => {
    const tab = (event.target as HTMLElement).closest<HTMLElement>('[role="tab"]')
    if (tab) reveal(tab)
  }

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      data-size={size}
      data-wrap={wrap ? "" : undefined}
      data-fade-start={fade && edges.start ? "" : undefined}
      data-fade-end={fade && edges.end ? "" : undefined}
      ref={setRefs}
      onScroll={(event) => {
        if (fade) updateEdges()
        ;(onScroll as React.UIEventHandler<HTMLDivElement> | undefined)?.(event)
      }}
      onFocus={(event) => {
        if (fade) revealTab(event)
        ;(onFocus as React.FocusEventHandler<HTMLDivElement> | undefined)?.(event)
      }}
      onClick={(event) => {
        if (fade) revealTab(event)
        ;(onClick as React.MouseEventHandler<HTMLDivElement> | undefined)?.(event)
      }}
      style={
        mask
          ? (state) => ({ ...(typeof style === "function" ? style(state) : style), maskImage: mask, WebkitMaskImage: mask })
          : style
      }
      className={cn("relative", tabsListVariants({ variant, size, shape }), wrap && TABS_WRAP, className)}
      {...props}
    >
      {children}
    </TabsPrimitive.List>
  )
}

/** Base length (px) the indicator is scaled from; any constant works. */
const INDICATOR_BASE = 100

/**
 * The underline of the `line` variant. Base UI measures the active tab; the
 * indicator follows it with `translate` and `scale` only (M2), from a fixed
 * 100 px base, so it glides from one label to the next on the compositor.
 * Before hydration the --active-tab-* variables Base UI's inline script sets
 * place it (width/height from the variables, no transition).
 */
function TabsIndicator({ className, style, ...props }: TabsPrimitive.Indicator.Props) {
  // The first measured position must not animate from the pre-hydration box.
  const positioned = React.useRef(false)
  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      renderBeforeHydration
      className={cn(
        "pointer-events-none absolute z-0 bg-primary transition-transform duration-base ease-entrance motion-reduce:transition-none",
        // Horizontal: flush with the list's bottom edge, covering the baseline.
        "group-data-[orientation=horizontal]/tabs-list:bottom-0 group-data-[orientation=horizontal]/tabs-list:left-0 group-data-[orientation=horizontal]/tabs-list:h-0.5 group-data-[orientation=horizontal]/tabs-list:w-(--active-tab-width) group-data-[orientation=horizontal]/tabs-list:translate-x-(--active-tab-left) group-data-[orientation=horizontal]/tabs-list:origin-left",
        // Vertical: sits on the rail (the list's left border), covering it.
        "group-data-[orientation=vertical]/tabs-list:top-0 group-data-[orientation=vertical]/tabs-list:-left-px group-data-[orientation=vertical]/tabs-list:h-(--active-tab-height) group-data-[orientation=vertical]/tabs-list:w-0.5 group-data-[orientation=vertical]/tabs-list:translate-y-(--active-tab-top) group-data-[orientation=vertical]/tabs-list:origin-top",
        className
      )}
      style={(state) => {
        const own = typeof style === "function" ? style(state) : style
        const pos = state.activeTabPosition
        const size = state.activeTabSize
        if (!pos || !size) return own
        const first = !positioned.current
        positioned.current = true
        const placed: React.CSSProperties =
          state.orientation === "vertical"
            ? { height: INDICATOR_BASE, translate: `0 ${pos.top}px`, scale: `1 ${size.height / INDICATOR_BASE}` }
            : { width: INDICATOR_BASE, translate: `${pos.left}px 0`, scale: `${size.width / INDICATOR_BASE} 1` }
        return { ...placed, ...(first ? { transition: "none" } : null), ...own }
      }}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  count,
  children,
  ...props
}: TabsPrimitive.Tab.Props & {
  /** A count after the label (an indigo pill), shown on the active tab only. */
  count?: number
}) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "group/tab relative z-10 inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-fast ease-move",
        "text-text-secondary hover:text-foreground",
        // Focus (owner rules 31 Oct and 29 Nov 2026): the bordered Tab Button gets the shared focus-ring (indigo border,
        // 2 px indigo-300 ring on it). The line tab has no ring: focus shows in the text colour and the underline, as
        // on hover. An inactive tab turns foreground over a grey line; the active one keeps its indigo line and its
        // label turns foreground.
        "outline-none group-data-[variant=default]/tabs-list:focus-ring",
        "group-data-[variant=line]/tabs-list:focus-visible:text-foreground group-data-[variant=line]/tabs-list:data-active:focus-visible:text-foreground",
        "disabled:pointer-events-none disabled:text-text-tertiary aria-disabled:pointer-events-none aria-disabled:text-text-tertiary",
        "group-data-[orientation=horizontal]/tabs-list:h-full group-data-[orientation=horizontal]/tabs-list:group-data-[wrap]/tabs-list:h-(--tab-h) group-data-[orientation=vertical]/tabs-list:h-(--tab-h) group-data-[orientation=vertical]/tabs-list:w-full group-data-[orientation=vertical]/tabs-list:justify-start",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // Tab Button: bordered, filling with the indigo tint when active.
        "group-data-[orientation=horizontal]/tabs-list:group-data-[variant=default]/tabs-list:flex-1 group-data-[variant=default]/tabs-list:border group-data-[variant=default]/tabs-list:border-border group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:px-4",
        // Figma Tab Button: hover bg-page, pressed bg-subtle; selected is the indigo tint with an indigo-300 border
        // that stays tinted on hover and goes bg-subtle while pressed.
        "group-data-[variant=default]/tabs-list:hover:bg-bg-page group-data-[variant=default]/tabs-list:active:bg-bg-subtle",
        "group-data-[variant=default]/tabs-list:data-active:border-(color:--indigo-300) group-data-[variant=default]/tabs-list:data-active:bg-tint-indigo group-data-[variant=default]/tabs-list:data-active:text-tint-text-indigo group-data-[variant=default]/tabs-list:data-active:hover:bg-tint-indigo group-data-[variant=default]/tabs-list:data-active:active:bg-bg-subtle",
        // A badge or counter at the end of a bordered tab (owner 15 Nov 2026): as far from the right edge as from the top
        // and bottom, (tab height - 2 px border - 20 px badge) / 2; label to badge stays the 8 px gap.
        "group-data-[variant=default]/tabs-list:has-[>[data-slot=badge]:last-child]:pe-[calc((var(--tab-h)-2px-1.25rem)/2)] group-data-[variant=default]/tabs-list:has-[>[data-slot=badge-counter]:last-child]:pe-[calc((var(--tab-h)-2px-1.25rem)/2)] group-data-[variant=default]/tabs-list:data-active:has-[>[data-slot=tabs-trigger-count]:last-child]:pe-[calc((var(--tab-h)-2px-1.25rem)/2)]",
        // Tab Item: nothing but the label and the underline below it.
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:px-0 group-data-[variant=line]/tabs-list:data-active:text-text-link",
        // Vertical line: the label sits right of the rail.
        "group-data-[orientation=vertical]/tabs-list:group-data-[variant=line]/tabs-list:px-4",
        // The underline belongs to the tab: the grey baseline (or rail) never moves or changes size, and switching
        // tabs only swaps which tab shows its indigo 2 px line. No gliding indicator.
        "group-data-[variant=line]/tabs-list:after:pointer-events-none group-data-[variant=line]/tabs-list:after:absolute group-data-[variant=line]/tabs-list:after:bg-primary group-data-[variant=line]/tabs-list:after:opacity-0 group-data-[variant=line]/tabs-list:after:transition-opacity group-data-[variant=line]/tabs-list:after:duration-fast group-data-[variant=line]/tabs-list:after:ease-entrance motion-reduce:group-data-[variant=line]/tabs-list:after:transition-none group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        // Line variant: an inactive tab shows a grey underline on hover and on keyboard focus (Tab Item), the active one
        // keeps the indigo one.
        "group-data-[variant=line]/tabs-list:not-data-active:hover:after:bg-border-control group-data-[variant=line]/tabs-list:not-data-active:hover:after:opacity-100",
        "group-data-[variant=line]/tabs-list:not-data-active:focus-visible:after:bg-border-control group-data-[variant=line]/tabs-list:not-data-active:focus-visible:after:opacity-100",
        "group-data-[orientation=horizontal]/tabs-list:group-data-[variant=line]/tabs-list:after:inset-x-0 group-data-[orientation=horizontal]/tabs-list:group-data-[variant=line]/tabs-list:after:bottom-0 group-data-[orientation=horizontal]/tabs-list:group-data-[variant=line]/tabs-list:after:h-0.5",
        "group-data-[orientation=vertical]/tabs-list:group-data-[variant=line]/tabs-list:after:inset-y-0 group-data-[orientation=vertical]/tabs-list:group-data-[variant=line]/tabs-list:after:-left-px group-data-[orientation=vertical]/tabs-list:group-data-[variant=line]/tabs-list:after:w-0.5",
        className
      )}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span data-slot="tabs-trigger-count" className="hidden group-data-active/tab:inline-flex">
          <Badge color="indigo" badgeStyle="light" shape="pill">
            {count}
          </Badge>
        </span>
      )}
    </TabsPrimitive.Tab>
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 rounded-md text-sm outline-none group-data-switched/tabs:animate-in group-data-switched/tabs:fade-in-0 group-data-switched/tabs:slide-in-from-bottom-1 group-data-switched/tabs:duration-base group-data-switched/tabs:ease-entrance motion-reduce:animate-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-0 focus-visible:outline-(color:--indigo-300)", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsIndicator, TabsContent, tabsListVariants }
