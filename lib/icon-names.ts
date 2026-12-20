export const iconNames = [
  "Briefcase",
  "CookingPot",
  "Dumbbell",
  "Flower2",
  "Hammer",
  "Home",
  "Landmark",
  "Pencil",
  "Scissors",
  "Shirt",
  "ShoppingBasket",
  "Smartphone",
  "Sparkles",
  "Ticket",
  "ToyBrick",
  "UtensilsCrossed",
] as const;

export type IconName = (typeof iconNames)[number];

export function isIconName(value: string): value is IconName {
  return (iconNames as readonly string[]).includes(value);
}
