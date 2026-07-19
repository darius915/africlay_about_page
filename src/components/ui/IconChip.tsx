import {
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  CreditCard,
  Globe2,
  Handshake,
  HeartHandshake,
  Landmark,
  LockKeyhole,
  MapPinned,
  MessageCircle,
  MessagesSquare,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  TrendingUp,
  Truck,
  UserRoundCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { IconKey } from '../../data/content'

const icons: Record<IconKey, LucideIcon> = {
  badgeCheck: BadgeCheck,
  calendarCheck: CalendarCheck,
  clipboardList: ClipboardList,
  creditCard: CreditCard,
  globe: Globe2,
  handshake: Handshake,
  heartHandshake: HeartHandshake,
  landmark: Landmark,
  lockKeyhole: LockKeyhole,
  mapPinned: MapPinned,
  messageCircle: MessageCircle,
  messagesSquare: MessagesSquare,
  packageCheck: PackageCheck,
  search: Search,
  shield: ShieldCheck,
  shoppingBag: ShoppingBag,
  star: Star,
  store: Store,
  trendingUp: TrendingUp,
  truck: Truck,
  userRoundCheck: UserRoundCheck,
}

type IconChipProps = {
  icon: IconKey
  tone?: 'primary' | 'secondary'
  className?: string
}

export function IconChip({
  icon,
  tone = 'primary',
  className = '',
}: IconChipProps) {
  const Icon = icons[icon]
  const toneClasses =
    tone === 'primary'
      ? 'bg-primary-tint text-primary'
      : 'bg-secondary-tint text-secondary-dark'

  return (
    <span
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${toneClasses} ${className}`}
      aria-hidden="true"
    >
      <Icon className="h-5 w-5" strokeWidth={2} />
    </span>
  )
}
