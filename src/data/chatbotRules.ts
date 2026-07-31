import { STORE_INFO } from './storeData';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  suggestedAction?: {
    type: 'category' | 'product';
    target: string;
    label: string;
  };
}

export const INITIAL_GREETING: ChatMessage = {
  id: 'greeting',
  sender: 'bot',
  text: `Hi! I'm here to help you find what you're looking for at ${STORE_INFO.name}. Ask me about our socks, underwear, pants, or stationery!`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

export const QUICK_PROMPTS = [
  'What products do you sell?',
  'Store hours & location',
  'Pricing for categories',
  'Return & shipping policy',
];

export function generateLocalBotResponse(query: string): string {
  const q = query.toLowerCase().trim();

  // Store Hours & Contact
  if (q.includes('hour') || q.includes('open') || q.includes('close') || q.includes('time') || q.includes('contact') || q.includes('phone') || q.includes('call') || q.includes('location') || q.includes('address') || q.includes('where')) {
    return `🏬 **${STORE_INFO.name} Store Details:**\n\n` +
      `• **Phone:** ${STORE_INFO.phone}\n` +
      `• **Email:** ${STORE_INFO.email}\n` +
      `• **Address:** ${STORE_INFO.address}, ${STORE_INFO.cityStateZip}\n\n` +
      `🕒 **Opening Hours:**\n` +
      `• ${STORE_INFO.hours.weekday}\n` +
      `• ${STORE_INFO.hours.saturday}\n` +
      `• ${STORE_INFO.hours.sunday}`;
  }

  // Categories & Overview
  if (q.includes('category') || q.includes('what do you sell') || q.includes('products') || q.includes('items') || q.includes('inventory') || q.includes('catalog')) {
    return `🛍️ **Our Main Product Categories:**\n\n` +
      `1. **Socks & Hosiery:** All-day cushioned cotton ankle socks & winter wool crew socks.\n` +
      `2. **Men's Underwear:** Ultra-soft combed cotton boxer briefs & classic athletic briefs.\n` +
      `3. **Women's Underwear:** Seamless high-waist cotton panties & wire-free comfort bralettes.\n` +
      `4. **Pants & Trousers:** Everyday flex stretch chinos, dark wash denim jeans, & fleece sweatpants.\n` +
      `5. **Stationery & Supplies:** Executive A5 hardcover journals, precision gel pens, & sticky note sets.\n\n` +
      `Would you like to know more about pricing or sizing for any specific category?`;
  }

  // Price & Cost Queries
  if (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('naira') || q.includes('₦') || q.includes('rate') || q.includes('cheap') || q.includes('range')) {
    return `💰 **Price Ranges by Category (All prices in ₦):**\n\n` +
      `• **Socks & Hosiery:** ₦4,500 – ₦5,800 per multi-pack\n` +
      `• **Men's Underwear:** ₦6,000 – ₦7,500 per multi-pack\n` +
      `• **Women's Underwear:** ₦5,500 – ₦6,500 per pack/top\n` +
      `• **Pants & Trousers:** ₦10,500 – ₦16,500\n` +
      `• **Stationery & Supplies:** ₦2,500 – ₦3,500\n\n` +
      `✨ *Tip: Enjoy FREE local delivery when your order reaches ₦25,000!*`;
  }

  // Shipping & Delivery
  if (q.includes('ship') || q.includes('deliver') || q.includes('fee') || q.includes('dispatch') || q.includes('order')) {
    return `🚚 **Shipping & Delivery Information:**\n\n` +
      `• **Free Delivery:** Available on all orders over ₦25,000!\n` +
      `• **Standard Delivery Fee:** ₦1,500 flat rate for orders below ₦25,000.\n` +
      `• **Dispatch Time:** Orders placed before 2:00 PM are processed and dispatched the same business day.\n` +
      `• **Tracking:** Real-time SMS and WhatsApp updates provided with every order.`;
  }

  // Return & Exchange Policy
  if (q.includes('return') || q.includes('exchange') || q.includes('refund') || q.includes('policy') || q.includes('warranty')) {
    return `🔄 **7-Day Return & Exchange Policy:**\n\n` +
      `• We offer a **7-day hassle-free return and exchange policy**.\n` +
      `• Returned items must be unopened, unworn, and in their original packaging with tags intact.\n` +
      `• Defective or damaged items qualify for an immediate free replacement or full refund.\n` +
      `• Contact us at ${STORE_INFO.phone} or ${STORE_INFO.email} to start a return.`;
  }

  // Socks
  if (q.includes('sock') || q.includes('hosiery') || q.includes('feet') || q.includes('wool')) {
    return `🧦 **Socks & Hosiery Details:**\n\n` +
      `• **Materials:** Breathable 80% combed cotton, 15% polyester, 5% spandex for stretch. Winter wool option available in heavy thermal blend.\n` +
      `• **Sizing:** Shoe sizes US 6 – 12 (Stretch fit).\n` +
      `• **Packs & Pricing:** 6-Pack Ankle Socks (₦4,500), 3-Pack Thermal Wool Crew Socks (₦5,800).\n` +
      `• **Colors:** Classic White, Onyx Black, & Charcoal Grey multi-packs.`;
  }

  // Underwear (Men's & Women's)
  if (q.includes('under') || q.includes('boxer') || q.includes('panty') || q.includes('panties') || q.includes('brief') || q.includes('bralette')) {
    return `🩲 **Underwear Collection Details:**\n\n` +
      `• **Men's Underwear:** Ultra-soft combed cotton boxer briefs (3-pack for ₦7,500) and classic briefs (4-pack for ₦6,000). Sizes: S, M, L, XL, XXL.\n` +
      `• **Women's Underwear:** Seamless high-waist cotton briefs (5-pack for ₦6,500) and wire-free comfort bralettes (₦5,500). Sizes: S, M, L, XL.\n` +
      `• **Features:** Tagless comfort, anti-chafing soft waistband, and 100% natural cotton crotch lining.`;
  }

  // Pants & Trousers
  if (q.includes('pant') || q.includes('trouser') || q.includes('jean') || q.includes('chino') || q.includes('jogger') || q.includes('sweatpant')) {
    return `👖 **Pants & Trousers Collection:**\n\n` +
      `• **Everyday Flex Stretch Chinos (₦14,500):** 98% cotton twill + 2% elastane. Colors: Khaki, Navy, Olive, Black. Waist 30–40".\n` +
      `• **Classic Dark Wash Jeans (₦16,500):** Heavy-duty comfort stretch denim. Waist 30–40".\n` +
      `• **Fleece Lounge Sweatpants (₦10,500):** Ultra-soft fleece lining with elastic drawstring waist. Sizes S–XXL.`;
  }

  // Stationery
  if (q.includes('stationery') || q.includes('pen') || q.includes('journal') || q.includes('notebook') || q.includes('paper') || q.includes('note') || q.includes('book')) {
    return `📝 **Stationery & Office Supplies:**\n\n` +
      `• **Executive Journal Notebook (₦3,500):** A5 size, 192 acid-free 100gsm cream pages, ribbon bookmark & elastic closure band.\n` +
      `• **Precision Gel Pen 10-Pack (₦2,800):** 0.5mm fine-point smooth ink gel pens in quick-dry black ink.\n` +
      `• **Sticky Notes & Marker Pad Set (₦2,500):** Multi-color sticky note tabs in compact binder organizer.`;
  }

  // Sizing & Materials general query
  if (q.includes('size') || q.includes('fit') || q.includes('material') || q.includes('fabric') || q.includes('cotton')) {
    return `📏 **Sizing & Material Guidance:**\n\n` +
      `• **Socks:** One size fits US shoe sizes 6–12 comfortably.\n` +
      `• **Men's Underwear:** True-to-size stretch fit (S: 28-30", M: 32-34", L: 36-38", XL: 40-42", XXL: 44-46").\n` +
      `• **Women's Underwear:** Seamless stretch (S: 4-6, M: 8-10, L: 12-14, XL: 16-18).\n` +
      `• **Pants:** Waist sizes 30" to 40" in standard 32" inseam length.\n` +
      `• **Fabrics:** We use premium pre-shrunk combed cotton, breathable spandex blends, and heavy thermal wool.`;
  }

  // Default friendly catch-all assistant response
  return `Thank you for asking! At **${STORE_INFO.name}**, we specialize in family everyday essentials including:\n\n` +
    `🧦 **Socks & Hosiery** (from ₦4,500)\n` +
    `🩲 **Men's & Women's Underwear** (from ₦5,500)\n` +
    `👖 **Pants & Trousers** (from ₦10,500)\n` +
    `📝 **Stationery & School Supplies** (from ₦2,500)\n\n` +
    `You can call us anytime at **${STORE_INFO.phone}**, or ask me about our store hours, location, return policy, or delivery details!`;
}
