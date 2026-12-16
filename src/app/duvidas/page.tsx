'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
  Ruler,
  ChevronDown,
  ArrowRight,
  Zap
} from 'lucide-react';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';

export default function DuvidasPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Como funciona o envio pelo Mercado Envios FULL no site oficial?',
      a: 'Nossos produtos físicos ficam estocados diretamente dentro dos centros de distribuição do Mercado Livre (CDs de Cajamar/SP, Louveira/SP, Extrema/MG e Salvador/BA). Assim que o seu pedido é confirmado aqui no site oficial, ele é empacotado e despachado automaticamente com a mesma frota de vans e aviões do Mercado Livre, garantindo entregas no mesmo dia ou no dia seguinte com código de rastreamento oficial.'
    },
    {
      q: 'Qual a vantagem de comprar no site oficial em vez do Mercado Livre?',
      a: 'No nosso site oficial você conta com benefícios exclusivos: 5% de desconto imediato no Pix, cupons promocionais ativos (como VINTA10 para primeira compra), acesso antecipado a novos drops limitados, atendimento personalizado direto da fábrica em Montes Claros e as mesmas garantias de pagamento pelo Mercado Pago e frete FULL.'
    },
    {
      q: 'O pagamento é seguro? Como funciona a garantia Mercado Pago?',
      a: 'Sim, 100% seguro. O processamento financeiro é realizado pela infraestrutura oficial do Mercado Pago com criptografia bancária de ponta a ponta. Você conta com o Programa Compra Garantida: seu dinheiro só é liberado após a confirmação da entrega em perfeitas condições.'
    },
    {
      q: 'Como funciona a Primeira Troca Grátis em até 30 dias?',
      a: 'Se a peça não servir ou você quiser trocar de cor, não tem burocracia. Você tem até 30 dias corridos após o recebimento para solicitar a troca. Nós geramos uma etiqueta reversa pré-paga do Mercado Livre sem nenhum custo para você postar em qualquer agência dos Correios ou ponto Mercado Livre.'
    },
    {
      q: 'Como escolher o tamanho ideal na modelagem Boxy Cut noventista?',
      a: 'Nossas peças já possuem corte boxy americano com caimento amplo (ombros caídos e peito largo). Recomendamos comprar o seu tamanho habitual para o visual streetwear oversized autêntico. Se você prefere um caimento mais ajustado ao corpo, escolha um tamanho menor. Consulte nossa tabela completa de medidas em cada produto.'
    },
    {
      q: 'O que significa a gramatura de 260g/m² e 400g/m²?',
      a: 'A gramatura indica a densidade e o peso do tecido por metro quadrado. Enquanto camisetas convencionais de shopping usam malhas finas de 140g a 160g/m² (que ficam transparentes e deformam rápido), a VintaMOC utiliza malha penteada pesada de 260g/m² e moletom 3 cabos de 400g/m², garantindo estrutura encorpada, toque aveludado e durabilidade de anos.'
    },
    {
      q: 'Quais são as opções de parcelamento e formas de pagamento?',
      a: 'Aceitamos Pix com 5% de desconto e aprovação imediata, cartões de crédito (Visa, Mastercard, Elo, Hipercard, Amex) em até 10x sem juros através do Mercado Pago, além de saldo na conta Mercado Pago e Mercado Crédito.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1d1512] flex flex-col justify-between font-sans">
      <VintaMocHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Breadcrumb */}
        <div className="text-[11px] font-mono text-[#634636] flex items-center gap-1.5 uppercase">
          <Link href="/" className="hover:text-[#1d1512] font-bold text-[#1d1512]">VintaMOC</Link>
          <span>/</span>
          <strong className="text-[#1d1512]">Central de Ajuda & FAQ</strong>
        </div>

        {/* Header Hero */}
        <div className="bg-white p-6 sm:p-10 border border-[#ede5da] rounded-xs shadow-sm space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1d1512] text-[#f5f1e8] text-[10px] font-mono font-bold uppercase rounded-xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#cfbea9]" />
            Dúvidas Frequentes & Suporte
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1d1512] uppercase tracking-[-0.03em] font-sans">
            TUDO SOBRE A OPERAÇÃO & CONFECÇÃO VINTAMOC
          </h1>
          <p className="text-xs sm:text-sm text-[#634636] leading-relaxed max-w-2xl font-sans">
            Tire suas dúvidas sobre a operação da VintaMOC, prazos de entrega via Despacho FULL, proteção de compra Mercado Pago e especificações técnicas de confecção.
          </p>
        </div>

        {/* Pillars Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-white p-4 border border-[#ede5da] rounded-xs shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#1d1512]">
              <Zap className="w-4 h-4 fill-[#1d1512]" />
              <span>LOGÍSTICA FULL</span>
            </div>
            <p className="text-[11px] text-[#634636] leading-snug">
              Despacho imediato pelo centro de distribuição integrado.
            </p>
          </div>

          <div className="bg-white p-4 border border-[#ede5da] rounded-xs shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#1d1512]">
              <ShieldCheck className="w-4 h-4 text-[#634636]" />
              <span>MERCADO PAGO</span>
            </div>
            <p className="text-[11px] text-[#634636] leading-snug">
              Até 10x sem juros ou 5% OFF no Pix com proteção ao comprador.
            </p>
          </div>

          <div className="bg-white p-4 border border-[#ede5da] rounded-xs shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#1d1512]">
              <RotateCcw className="w-4 h-4 text-[#1d1512]" />
              <span>30 DIAS DE TROCA</span>
            </div>
            <p className="text-[11px] text-[#634636] leading-snug">
              Primeira troca 100% gratuita sem custo de frete reverso.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white border border-[#e4e4e7] rounded-xs p-6 shadow-2xs space-y-3">
          <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-[#111215] pb-3 border-b border-[#ededed]">
            Perguntas Respondidas
          </h2>

          <div className="divide-y divide-[#f0f0f2]">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="py-4">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex items-center justify-between w-full text-left font-bold text-sm text-[#1d1512] hover:text-[#634636] transition-colors gap-4 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1d1512]' : 'text-[#8c7b6d]'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 text-xs text-[#555555] leading-relaxed pr-6 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA to Catalog */}
        <div className="text-center pt-2">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#111215] hover:bg-black text-white font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors shadow-xs"
          >
            <span>Ver Catálogo Completo (20 Peças)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </main>

      <TacoBottomFooter />
      <CartDrawer />
    </div>
  );
}
