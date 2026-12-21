"use client"

import * as React from "react"
import {
  AddIcon,
  ArrowDownIcon,
  ArrowDownRightIcon,
  ArrowLeftIcon,
  ArrowLeftToLineIcon,
  ArrowRightIcon,
  ArrowRightToLineIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  AtIcon,
  BellIcon,
  BlockquoteIcon,
  BoltIcon,
  BookmarkIcon,
  BookmarkSlashIcon,
  BoxIcon,
  BranchIcon,
  BuildingIcon,
  CalendarDayIcon,
  CalendarIcon,
  ChartColumnsIcon,
  CheckCircleIcon,
  CheckIcon,
  CheckSquareIcon,
  CheckSquareOpenIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleIcon,
  CircleSlashIcon,
  ClockIcon,
  CloudUpIcon,
  CodeSquareIcon,
  CopyIcon,
  CursorIcon,
  DangerCircleIcon,
  DangerTriangleIcon,
  DocumentCodeIcon,
  DocumentDiffIcon,
  DocumentEditIcon,
  DocumentIcon,
  DocumentTextIcon,
  DownloadIcon,
  DragVerticalIcon,
  ExternalSquareIcon,
  EyeIcon,
  EyeSlashIcon,
  FilterLinesIcon,
  FlagIcon,
  FolderIcon,
  FolderOpenIcon,
  GlobeIcon,
  HandIcon,
  HashtagIcon,
  Heading1Icon,
  Heading2Icon,
  HeartIcon,
  ImageIcon,
  ImageSlashIcon,
  InboxIcon,
  InfoCircleIcon,
  InvoiceIcon,
  LinkIcon,
  ListBulletsIcon,
  ListNumbersIcon,
  ListTodoIcon,
  LoaderCircleIcon,
  LockIcon,
  MaximizeCornersIcon,
  MaximizeIcon,
  MenuIcon,
  MessageRoundIcon,
  MessageSquareIcon,
  MicrophoneIcon,
  MinimizeIcon,
  MinusCircleIcon,
  MinusIcon,
  MoonSimpleIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PaperclipIcon,
  PauseIcon,
  PencilIcon,
  PhoneIcon,
  PictureInPictureIcon,
  PipetteIcon,
  PlayIcon,
  ProhibitedIcon,
  QuestionCircleIcon,
  RefreshIcon,
  RemoveIcon,
  ReplyIcon,
  RobotIcon,
  RotateLeftIcon,
  RotateRightIcon,
  SearchIcon,
  SearchRemoveIcon,
  SearchZoomInIcon,
  SearchZoomOutIcon,
  SeparatorHorizontalIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SidebarRightIcon,
  SlashIcon,
  SlidersHorizontalIcon,
  SortIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  StickyNoteIcon,
  SunIcon,
  TableIcon,
  TargetIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
  ThumbDownIcon,
  ThumbUpIcon,
  TimerIcon,
  TrashIcon,
  TrendDownIcon,
  TrendUpIcon,
  UndoIcon,
  UserIcon,
  VideoIcon,
  WorkflowIcon,
  WrenchIcon,
} from "@wunderui/icons"

/**
 * Props every icon of an `IconSet` receives: the SVG attributes the components set (`className`,
 * `aria-hidden`, `strokeWidth`, `data-*`, `style` …) and `size`. Sizes come from the `size-*` classes
 * the components put on the icon, so a replacement only has to pass `className` on to its `<svg>`.
 */
type IconProps = Omit<React.SVGProps<SVGSVGElement>, "ref" | "children" | "dangerouslySetInnerHTML"> & {
  /** Width and height; the components size icons through `className` instead. */
  size?: number | string
}

type IconComponent = React.ComponentType<IconProps>

// The checkbox draws its mark heavier so it reads at 14 px: 3 on the 24 grid for the check, 4 for the
// minus. The weight belongs to these drawings, so a replacement set brings its own.
function CheckboxCheck(props: IconProps) {
  return <CheckIcon strokeWidth={3} {...props} />
}
function CheckboxIndeterminate(props: IconProps) {
  return <MinusIcon strokeWidth={4} {...props} />
}

/**
 * The WunderIcons the components draw themselves (chevrons, checks, close buttons, status marks,
 * table tools …), one name per role. `IconProvider` swaps them for another set; without a provider
 * the components render exactly these icons. Icons you pass to a component as a prop are
 * yours and never resolved through here.
 */
const DEFAULT_ICONS = {
  // chevrons and arrows
  chevronDown: ChevronDownIcon,
  chevronUp: ChevronUpIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  chevronsLeft: ChevronsLeftIcon,
  chevronsRight: ChevronsRightIcon,
  arrowUp: ArrowUpIcon,
  arrowDown: ArrowDownIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  arrowUpRight: ArrowUpRightIcon,
  arrowDownRight: ArrowDownRightIcon,
  trendUp: TrendUpIcon,
  trendDown: TrendDownIcon,
  moveUp: ArrowUpIcon,
  moveDown: ArrowDownIcon,
  send: ArrowUpIcon,
  external: ExternalSquareIcon,
  // actions
  check: CheckIcon,
  close: RemoveIcon,
  plus: AddIcon,
  minus: MinusIcon,
  search: SearchIcon,
  searchEmpty: SearchRemoveIcon,
  copy: CopyIcon,
  download: DownloadIcon,
  upload: CloudUpIcon,
  edit: PencilIcon,
  trash: TrashIcon,
  undo: UndoIcon,
  reset: RotateLeftIcon,
  regenerate: RotateLeftIcon,
  retry: RotateRightIcon,
  refresh: RefreshIcon,
  more: MoreHorizontalIcon,
  moreVertical: MoreVerticalIcon,
  grip: DragVerticalIcon,
  menu: MenuIcon,
  panelRight: SidebarRightIcon,
  expand: MaximizeIcon,
  collapse: MinimizeIcon,
  // floating panel windows
  minimize: MinusIcon,
  dock: SidebarRightIcon,
  undock: PictureInPictureIcon,
  show: EyeIcon,
  hide: EyeSlashIcon,
  pin: BookmarkIcon,
  unpin: BookmarkSlashIcon,
  eyedropper: PipetteIcon,
  attach: PaperclipIcon,
  stop: SquareIcon,
  microphone: MicrophoneIcon,
  reply: ReplyIcon,
  thumbsUp: ThumbUpIcon,
  thumbsDown: ThumbDownIcon,
  // data table
  filter: FilterLinesIcon,
  view: SlidersHorizontalIcon,
  sortAsc: ArrowUpIcon,
  sortDesc: ArrowDownIcon,
  sortNone: SortIcon,
  pinStart: ArrowLeftToLineIcon,
  pinEnd: ArrowRightToLineIcon,
  chart: ChartColumnsIcon,
  table: TableIcon,
  // form marks
  checkboxCheck: CheckboxCheck,
  checkboxIndeterminate: CheckboxIndeterminate,
  checkboxOff: SquareIcon,
  checkboxOn: CheckSquareIcon,
  radioOff: CircleIcon,
  radioOn: CircleDotIcon,
  // status
  spinner: LoaderCircleIcon,
  warning: DangerTriangleIcon,
  error: DangerCircleIcon,
  success: CheckCircleIcon,
  info: InfoCircleIcon,
  help: QuestionCircleIcon,
  verified: ShieldCheckIcon,
  securityAlert: ShieldAlertIcon,
  cancelled: ProhibitedIcon,
  pause: PauseIcon,
  play: PlayIcon,
  pending: CircleIcon,
  circleDashed: CircleDashedIcon,
  circleMinus: MinusCircleIcon,
  circleSlash: CircleSlashIcon,
  lock: LockIcon,
  inbox: InboxIcon,
  imageMissing: ImageSlashIcon,
  clock: ClockIcon,
  timer: TimerIcon,
  calendar: CalendarDayIcon,
  dueDate: CalendarIcon,
  notification: BellIcon,
  sun: SunIcon,
  moon: MoonSimpleIcon,
  star: StarIcon,
  heart: HeartIcon,
  package: BoxIcon,
  smartphone: PhoneIcon,
  // chart event markers (ChartAnnotations events)
  flag: FlagIcon,
  // AI and chat
  agent: RobotIcon,
  user: UserIcon,
  tool: WrenchIcon,
  sparkles: SparklesIcon,
  zap: BoltIcon,
  globe: GlobeIcon,
  comment: MessageRoundIcon,
  message: MessageSquareIcon,
  mention: AtIcon,
  hash: HashtagIcon,
  link: LinkIcon,
  // files
  file: DocumentIcon,
  document: DocumentTextIcon,
  fileCode: DocumentCodeIcon,
  fileDiff: DocumentDiffIcon,
  image: ImageIcon,
  video: VideoIcon,
  folder: FolderIcon,
  folderOpen: FolderOpenIcon,
  // records (Record Chip)
  customer: BuildingIcon,
  deal: TargetIcon,
  invoice: InvoiceIcon,
  contract: DocumentEditIcon,
  task: CheckSquareOpenIcon,
  note: StickyNoteIcon,
  // breadcrumb
  slash: SlashIcon,
  // rich text editor
  formatBold: TextBoldIcon,
  formatItalic: TextItalicIcon,
  formatUnderline: TextUnderlineIcon,
  formatBulletList: ListBulletsIcon,
  formatNumberedList: ListNumbersIcon,
  formatLink: LinkIcon,
  formatHeading1: Heading1Icon,
  formatHeading2: Heading2Icon,
  formatTaskList: ListTodoIcon,
  formatQuote: BlockquoteIcon,
  formatDivider: SeparatorHorizontalIcon,
  formatCode: CodeSquareIcon,
  // flow canvas
  zoomIn: SearchZoomInIcon,
  zoomOut: SearchZoomOutIcon,
  fitView: MaximizeCornersIcon,
  toolSelect: CursorIcon,
  toolHand: HandIcon,
  tidyUp: WorkflowIcon,
  branch: BranchIcon,
} satisfies Record<string, IconComponent>

/** Every built-in icon role of the components (see `DEFAULT_ICONS`). */
type IconName = keyof typeof DEFAULT_ICONS

/** A replacement for some or all built-in icons; names left out keep the icon of the parent provider (or the WunderIcon). */
type IconSet = Partial<Record<IconName, IconComponent>>

const IconContext = React.createContext<IconSet | null>(null)

type IconProviderProps = {
  /** The icons to use instead of WunderIcons, by name. Names left out keep the icon of the parent provider. */
  icons: IconSet
  children?: React.ReactNode
}

/**
 * Swaps the icons the components draw themselves (the Select chevron, the Checkbox check, the Dialog
 * close button, the Data Table tools …) for another set. Providers nest: an inner provider replaces
 * only the names it lists. It renders no UI, and portals (Dialog, Sheet, menus) inherit it, since they
 * stay in the React tree. Without a provider every component draws WunderIcons. In WunderUI Core and Pro,
 * Lucide and Solar come ready made: `@wunderui/react/icons/lucide/set` and `@wunderui/react/icons/solar/set`.
 *
 * @example
 * import { solarSet } from "@wunderui/react/icons/solar/set"
 *
 * <IconProvider icons={solarSet}>
 *   <App />
 * </IconProvider>
 */
function IconProvider({ icons, children }: IconProviderProps) {
  const parent = React.useContext(IconContext)
  const value = React.useMemo(() => (parent ? { ...parent, ...icons } : icons), [parent, icons])
  return <IconContext.Provider value={value}>{children}</IconContext.Provider>
}

/**
 * The component for a built-in icon name: the one of the nearest `IconProvider`, otherwise the
 * WunderIcon.
 *
 * @example
 * const ChevronIcon = useIcon("chevronDown")
 * return <ChevronIcon className="size-4" />
 */
function useIcon(name: IconName): IconComponent {
  const icons = React.useContext(IconContext)
  return icons?.[name] ?? DEFAULT_ICONS[name]
}

type IconByNameProps = IconProps & {
  /** The built-in icon role, resolved through the nearest `IconProvider`. */
  name: IconName
}

/**
 * Draws a built-in icon by name, through the nearest `IconProvider`.
 *
 * @example
 * <Icon name="chevronDown" className="size-4" />
 */
function Icon({ name, ...props }: IconByNameProps) {
  const Component = useIcon(name)
  return <Component {...props} />
}

export { DEFAULT_ICONS, Icon, IconProvider, useIcon }
export type { IconByNameProps, IconComponent, IconName, IconProps, IconProviderProps, IconSet }
