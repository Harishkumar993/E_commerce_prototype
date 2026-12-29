import {
  Armchair,
  Coffee,
  Cpu,
  Gem,
  HeartPulse,
  Shirt,
  ShoppingBasket,
  Warehouse,
} from 'lucide-react'

const ICON_MAP = {
  'shopping-basket': ShoppingBasket,
  shirt: Shirt,
  coffee: Coffee,
  'heart-pulse': HeartPulse,
  cpu: Cpu,
  warehouse: Warehouse,
  gem: Gem,
  armchair: Armchair,
}

export default function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || ShoppingBasket
  return <Icon className={className} />
}
