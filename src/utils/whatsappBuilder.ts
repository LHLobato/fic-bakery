import { WHATSAPP_NUMBER } from '../config/bakery';
import { OrderPayload } from '../types/order';
import { formatBRL } from './currency';

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value: string, maxLength: number): string {
  return value
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);
}

export function buildWhatsAppOrderMessage(payload: OrderPayload): string {
  const { customer, items, catalogTotal } = payload;

  const safeName = sanitizeSingleLine(customer.name, 80) || 'Não informado';
  const safePhone = sanitizeSingleLine(customer.phone, 20) || 'Não informado';
  const safeAddress = sanitizeSingleLine(customer.address, 140) || 'Não informado';

  const lines: string[] = [
    '*NOVO PEDIDO | CAKE10 PADARIA E CONFEITARIA*',
    '*(Retirada no balcão | Pagamento na retirada)*',
    '',
    '*Dados do Cliente:*',
    `• Nome: ${safeName}`,
    `• Telefone: ${safePhone}`,
    `• Endereço: ${safeAddress}`,
  ];

  if (items.length > 0) {
    lines.push('', '*Itens selecionados no site:*');
    for (const item of items) {
      const safeQty = Math.max(1, Math.min(99, Math.floor(item.quantity)));
      const unitPrice = formatBRL(item.product.price);
      const subtotal = formatBRL(item.product.price * safeQty);
      lines.push(`• ${safeQty}x ${item.product.name} (${unitPrice}) | Subtotal: ${subtotal}`);
    }
    lines.push(`*Total estimado dos itens do catálogo:* ${formatBRL(catalogTotal)}`);
  }

  const freeText = sanitizeMultiline(customer.freeTextOrder, 500);
  if (freeText) {
    lines.push('', '*Itens informados por texto:*', freeText);
  }

  const notes = sanitizeSingleLine(customer.notes, 200);
  if (notes) {
    lines.push('', '*Observações:*', notes);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderUrl(payload: OrderPayload): string {
  return buildWhatsAppUrl(buildWhatsAppOrderMessage(payload));
}
