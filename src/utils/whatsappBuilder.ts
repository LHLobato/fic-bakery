import { WHATSAPP_NUMBER } from '../config/bakery';
import { OrderPayload } from '../types/order';
import { formatBRL } from './currency';

export function buildWhatsAppOrderMessage(payload: OrderPayload): string {
  const { customer, items, catalogTotal } = payload;

  const lines: string[] = [
    '*NOVO PEDIDO — PADARIA PÃO DOURADO*',
    '*(Retirada no balcão | Pagamento na retirada)*',
    '',
    '*Dados do Cliente:*',
    `• Nome: ${customer.name.trim() || 'Não informado'}`,
    `• Telefone: ${customer.phone.trim() || 'Não informado'}`,
    `• Endereço: ${customer.address.trim() || 'Não informado'}`,
  ];

  if (items.length > 0) {
    lines.push('', '*Itens selecionados no site:*');
    for (const item of items) {
      const unitPrice = formatBRL(item.product.price);
      const subtotal = formatBRL(item.product.price * item.quantity);
      lines.push(`• ${item.quantity}x ${item.product.name} (${unitPrice}) — Subtotal: ${subtotal}`);
    }
    lines.push(`*Total estimado dos itens do catálogo:* ${formatBRL(catalogTotal)}`);
  }

  const freeText = customer.freeTextOrder.trim();
  if (freeText) {
    lines.push('', '*Itens informados por texto:*', freeText);
  }

  const notes = customer.notes.trim();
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
