import { CartItem, Branch, Language } from './types';

export interface OrderDetails {
  cartItems: CartItem[];
  branch: Branch;
  fulfillment: 'delivery' | 'takeaway';
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  notes?: string;
  language: Language;
}

export function generateWhatsAppOrderUrl(details: OrderDetails): string {
  const {
    cartItems,
    branch,
    fulfillment,
    customerName,
    customerPhone,
    deliveryAddress,
    notes,
    language
  } = details;

  const isAr = language === 'ar';
  const total = cartItems.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2);
  const targetPhone = branch.whatsapp.replace(/[^0-9]/g, '');

  let message = isAr
    ? `🌯 *طلب جديد من موقع مطعم شاورمجي (Shawermaji)* 🌯\n\n`
    : `🌯 *New Order from Shawermaji Web App* 🌯\n\n`;

  message += isAr
    ? `📍 *الفرع المختار:* ${branch.name_ar}\n`
    : `📍 *Selected Branch:* ${branch.name_en}\n`;

  message += isAr
    ? `🚚 *طريقة الاستلام:* ${fulfillment === 'delivery' ? 'توصيل للمنزل' : 'استلام من الفرع (سفري)'}\n\n`
    : `🚚 *Fulfillment:* ${fulfillment === 'delivery' ? 'Home Delivery' : 'Pickup / Takeaway'}\n\n`;

  message += isAr
    ? `📋 *الأصناف المطلوبة:*\n`
    : `📋 *Order Items:*\n`;

  cartItems.forEach((cartItem, idx) => {
    const itemName = isAr ? cartItem.item.name_ar : cartItem.item.name_en;
    message += `${idx + 1}. *${cartItem.quantity}x ${itemName}* — (${cartItem.totalPrice.toFixed(2)} ${isAr ? 'د.أ' : 'JOD'})\n`;
    
    if (cartItem.selectedOption) {
      message += `   ▫️ *الخيار:* ${cartItem.selectedOption}\n`;
    }
    
    if (cartItem.selectedAddons && cartItem.selectedAddons.length > 0) {
      const addonNames = cartItem.selectedAddons
        .map(a => `${isAr ? a.name_ar : a.name_en} (+${a.price.toFixed(2)})`)
        .join(', ');
      message += `   ▫️ *الإضافات:* ${addonNames}\n`;
    }

    if (cartItem.specialInstructions) {
      message += `   ▫️ *ملاحظات:* ${cartItem.specialInstructions}\n`;
    }
  });

  message += isAr
    ? `\n💰 *المجموع الإجمالي:* *${total} د.أ*\n\n`
    : `\n💰 *Total Amount:* *${total} JOD*\n\n`;

  message += isAr
    ? `👤 *معلومات الزبون والتوصيل:*\n`
    : `👤 *Customer & Delivery Info:*\n`;

  message += isAr
    ? `• *الاسم:* ${customerName || 'غير محدد'}\n`
    : `• *Name:* ${customerName || 'N/A'}\n`;

  message += isAr
    ? `• *رقم الهاتف:* ${customerPhone || 'غير محدد'}\n`
    : `• *Phone:* ${customerPhone || 'N/A'}\n`;

  if (fulfillment === 'delivery') {
    message += isAr
      ? `• *عنوان التوصيل:* ${deliveryAddress || 'يرجى تزويدنا بالموقع'}\n`
      : `• *Delivery Address:* ${deliveryAddress || 'Please share live location'}\n`;
  }

  if (notes && notes.trim() !== '') {
    message += isAr
      ? `• *ملاحظات عامة:* ${notes}\n`
      : `• *General Notes:* ${notes}\n`;
  }

  message += isAr
    ? `\nيرجى تأكيد استلام الطلب وتزويدي بالوقت المتوقع للتجهيز. شكراً لكم!`
    : `\nPlease confirm receipt of the order and estimated prep time. Thank you!`;

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${targetPhone}?text=${encoded}`;
}
