import { isIconName, type IconName } from "@/lib/icon-names";
import {
  Briefcase,
  CookingPot,
  Dumbbell,
  Flower2,
  Hammer,
  Home,
  Landmark,
  Pencil,
  Scissors,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Ticket,
  ToyBrick,
  UtensilsCrossed,
} from "lucide-react";

const icons: Record<IconName, typeof ShoppingBasket> = {
  Briefcase,
  CookingPot,
  Dumbbell,
  Flower2,
  Hammer,
  Home,
  Landmark,
  Pencil,
  Scissors,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Ticket,
  ToyBrick,
  UtensilsCrossed,
};

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = isIconName(name) ? icons[name] : ShoppingBasket;
  return <Icon className={className} aria-hidden="true" />;
}
