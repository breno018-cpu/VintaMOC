/**
 * VintaMOC Transactional Email Service (Resend API + Sandbox Fallback)
 *
 * Envia e-mails automáticos ao cliente nos eventos:
 * - order_created: Confirmação de pedido realizado
 * - payment_confirmed: Confirmação de pagamento (Pix / Cripto / Cartão)
 * - order_shipped: Pedido despachado com código de rastreio Correios
 */

import { Order } from '@/types';

export type EmailEventType = 'order_created' | 'payment_confirmed' | 'order_shipped';

export interface EmailSendResult {
  success: boolean;
  mode: 'resend_live' | 'sandbox';
  messageId?: string;
  to: string;
  subject: string;
}

function buildEmailContent(event: EmailEventType, order: Order): { subject: string; html: string } {
  const storeUrl = process.env.NEXT_PUBLIC_STORE_URL || 'https://vintamoc.com.br';
  const totalFormatted = `R$ ${order.total.toFixed(2).replace('.', ',')}`;
  const firstName = order.customerName.split(' ')[0] || 'Cliente';

  const itemsHtml = order.items
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #e5dfd5;font-size:13px;">${i.quantity}x ${i.productName} (${i.size})</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5dfd5;text-align:right;font-family:monospace;font-size:13px;">R$ ${(i.price * i.quantity).toFixed(2).replace('.', ',')}</td>
        </tr>`
    )
    .join('');

  let subject = `Pedido #${order.id} recebido — VintaMOC`;
  let headline = `Recebemos o seu pedido, ${firstName}!`;
  let intro = `Seu pedido <strong>#${order.id}</strong> no valor de <strong>${totalFormatted}</strong> foi registrado em nosso ateliê.`;

  if (event === 'payment_confirmed') {
    subject = `Pagamento confirmado! Pedido #${order.id} — VintaMOC`;
    headline = `Pagamento aprovado, ${firstName}!`;
    intro = `Confirmamos o pagamento do seu pedido <strong>#${order.id}</strong> (${totalFormatted}). Ele já entrou em separação para despacho imediato.`;
  } else if (event === 'order_shipped') {
    subject = `Seu pedido #${order.id} foi enviado! — VintaMOC`;
    headline = `Seu pedido está a caminho, ${firstName}!`;
    intro = `O pedido <strong>#${order.id}</strong> foi despachado.${
      order.trackingCode
        ? ` Código de rastreio Correios: <strong style="color:#C8570F;">${order.trackingCode}</strong>.`
        : ''
    }`;
  }

  const html = `
    <div style="background:#EDE6DA;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#141210;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #B5AA9C;border-radius:8px;overflow:hidden;">
        <div style="background:#141210;color:#EDE6DA;padding:24px;text-align:center;">
          <div style="font-size:22px;font-weight:900;letter-spacing:-0.04em;">VINTAMOC</div>
          <div style="font-size:11px;color:#A89F82;letter-spacing:0.15em;text-transform:uppercase;margin-top:4px;">Ateliê Streetwear Autoral</div>
        </div>
        <div style="padding:28px 24px;">
          <h1 style="margin:0 0 12px;font-size:20px;color:#141210;">${headline}</h1>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#3a3632;">${intro}</p>
          <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
            ${itemsHtml}
            <tr>
              <td style="padding-top:12px;font-weight:700;font-size:14px;">Total</td>
              <td style="padding-top:12px;text-align:right;font-weight:900;font-size:15px;color:#C8570F;font-family:monospace;">${totalFormatted}</td>
            </tr>
          </table>
          <div style="text-align:center;margin-top:24px;">
            <a href="${storeUrl}/rastreio?codigo=${order.id}" style="display:inline-block;background:#141210;color:#EDE6DA;text-decoration:none;padding:12px 24px;border-radius:6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">
              Acompanhar Pedido
            </a>
          </div>
        </div>
        <div style="background:#faf8f4;padding:16px 24px;text-align:center;font-size:11px;color:#8C8477;border-top:1px solid #EDE6DA;">
          VintaMOC Confecção Autoral &bull; Montes Claros, MG
        </div>
      </div>
    </div>
  `;

  return { subject, html };
}

export async function sendOrderEmail(event: EmailEventType, order: Order): Promise<EmailSendResult> {
  const { subject, html } = buildEmailContent(event, order);
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'VintaMOC <pedidos@vintamoc.com.br>';

  if (apiKey && apiKey.trim().length > 5) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [order.customerEmail],
          subject,
          html
        })
      });

      if (res.ok) {
        const data = await res.json();
        return {
          success: true,
          mode: 'resend_live',
          messageId: data.id,
          to: order.customerEmail,
          subject
        };
      }
    } catch (err) {
      console.warn('[EmailService] Erro ao enviar via Resend, registrando em sandbox:', err);
    }
  }

  console.info(`[EmailService Sandbox] (${event}) Para: ${order.customerEmail} | Assunto: ${subject}`);
  return {
    success: true,
    mode: 'sandbox',
    messageId: `sandbox-${Date.now()}`,
    to: order.customerEmail,
    subject
  };
}
