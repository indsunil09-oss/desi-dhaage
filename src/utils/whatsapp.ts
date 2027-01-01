import { BUSINESS_CONFIG } from '../config/business';

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryUrl(topic?: string): string {
  const intro = topic
    ? `Hello Desi Dhaage, I would like to enquire about ${topic}.`
    : 'Hello Desi Dhaage, I visited your website and would like to know more about your current collections and store timings.';
  return buildWhatsAppUrl(intro);
}

export function buildProductEnquiryUrl(options: {
  name: string;
  code: string;
  size?: string;
  colour?: string;
}): string {
  const details: string[] = [
    `Hello Desi Dhaage, I would like to enquire about:`,
    `• Piece: ${options.name} (${options.code})`,
  ];
  if (options.size) details.push(`• Preferred size: ${options.size}`);
  if (options.colour) details.push(`• Preferred colour: ${options.colour}`);
  details.push(`Please share current availability and pricing.`);
  return buildWhatsAppUrl(details.join('\n'));
}
