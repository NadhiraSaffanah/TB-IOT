import {
  Archive,
  ArchiveRestore,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  Check,
  Clock3,
  CircleHelp,
  ListFilter,
  LogIn,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react'

const icons = {
  alert: TriangleAlert,
  archive: Archive,
  arrow: ArrowUpRight,
  bell: Bell,
  calendar: CalendarDays,
  check: Check,
  chevronDown: ChevronDown,
  clock: Clock3,
  close: X,
  edit: Pencil,
  login: LogIn,
  filter: ListFilter,
  logout: LogIn,
  pin: MapPin,
  plus: Plus,
  restore: ArchiveRestore,
  search: Search,
  trash: Trash2,
}

export default function Icon({ name, size = 20, className = '' }) {
  const IconComponent = icons[name] ?? CircleHelp

  return (
    <IconComponent
      aria-hidden="true"
      className={className}
      size={size}
      strokeWidth={1.8}
    />
  )
}
