
export function visitWhatsappMessage(mallName: string): string {
  return `Hi, I would like to visit ${mallName}. Could you help me with opening hours and what is on?`;
}

export function promotionWhatsappMessage(mallName: string, title: string): string {
  return `Hi, I saw your promotion '${title}' on the ${mallName} website and I would like to know more.`;
}

export function contactWhatsappMessage(input: {
  mallName: string;
  name: string;
  topic: string;
  message: string;
}): string {
  return [
    `Hi, I am writing from the ${input.mallName} website.`,
    `Name: ${input.name}`,
    `Topic: ${input.topic}`,
    `Message: ${input.message}`,
  ].join("\n");
}

export function storeWhatsappMessage(mallName: string, storeName: string): string {
  return `Hi ${storeName}, I found your listing on the ${mallName} website and would like to enquire.`;
}

export function storeUpdateWhatsappMessage(mallName: string, storeName: string): string {
  return `Hi ${mallName} management, I would like to request an update for the store listing "${storeName}".`;
}

export function productWhatsappMessage(mallName: string, productName: string, price: string): string {
  return `Hi ${mallName}, I saw "${productName}" (${price}) on your website. Is it in stock today?`;
}

export function rentWhatsappMessage(mallName: string): string {
  return `Hi ${mallName} management, I would like to enquire about renting a shop unit.`;
}
