'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Truck, CreditCard, ArrowRight, Check, Heart, MapPin } from 'lucide-react';

export default function VintaMocFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1d1512] text-[#f5f1e8] border-t border-[#34241e] font-sans selection:bg-[#cfbea9] selection:text-[#1d1512]">
      
      {/* 1. Newsletter Strip (Secret Outlet Style) */}
      <div className="border-b border-[#34241e] py-10 px-4 sm:px-6 lg:px-8 bg-[#17100e]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-[10px] font-mono uppercase text-[#cfbea9] font-bold tracking-widest block">
              CLUBE EXCLUSIVO VINTAMOC
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#f5f1e8]">
              CADASTRE-SE E RECEBA R$ 20 OFF NO PRIMEIRO DROP
            </h3>
            <p className="text-xs text-[#ede5da] font-light max-w-xl">
              Fique sabendo de lançamentos em tiragem limitada antes de esgotarem no estoque físico.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md flex gap-2">
            <input
              type="email"
              required
              placeholder="Digite seu melhor e-mail..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border border-white/20 text-[#f5f1e8] placeholder-white/50 text-xs font-mono px-4 py-3 rounded-xs focus:outline-none focus:border-[#cfbea9] transition-all"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#f5f1e8] hover:bg-white text-[#1d1512] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 flex-shrink-0"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4 text-[#1d1512]" />
                  <span>CUPOM ENVIADO</span>
                </>
              ) : (
                <>
                  <span>CADASTRAR</span>
                  <ArrowRight className="w-4 h-4 text-[#1d1512]" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* 2. Main Navigation Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-2xl font-black uppercase tracking-[-0.05em] text-[#f5f1e8]">
              VINTAMOC
            </span>
            <p className="text-xs text-[#ede5da] leading-relaxed max-w-sm font-light">
              Atelier independente de streetwear pesado fundado em Montes Claros (MG). Foco obsessivo em malhas de 260g/m² e 400g/m², corte boxy noventista e tingimento mineral orgânico.
            </p>
            <div className="text-[11px] font-mono text-[#cfbea9] space-y-1">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Montes Claros - Minas Gerais &bull; Brasil
              </p>
              <p>CNPJ: 52.849.201/0001-38 &bull; Confecção Própria</p>
            </div>
          </div>

          {/* Links Col 1: Institucional */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="font-bold uppercase text-[#cfbea9] tracking-wider text-[11px]">
              Institucional
            </h4>
            <ul className="space-y-2 text-[#ede5da]">
              <li>
                <Link href="/sobre" className="hover:text-white transition-colors">
                  A Marca & Manifesto 260g
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-white transition-colors">
                  Catálogo Completo
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-white transition-colors">
                  Lookbook Editorial 2026
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-white transition-colors">
                  Simulador de Gramatura
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Col 2: Ajuda */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="font-bold uppercase text-[#cfbea9] tracking-wider text-[11px]">
              Ajuda & Suporte
            </h4>
            <ul className="space-y-2 text-[#ede5da]">
              <li>
                <Link href="/rastreio" className="hover:text-white transition-colors">
                  Rastrear meu Pedido
                </Link>
              </li>
              <li>
                <Link href="/duvidas" className="hover:text-white transition-colors">
                  Trocas e Devoluções (30 Dias)
                </Link>
              </li>
              <li>
                <Link href="/duvidas" className="hover:text-white transition-colors">
                  Tabela de Medidas Boxy
                </Link>
              </li>
              <li>
                <Link href="/duvidas" className="hover:text-white transition-colors">
                  Prazos de Entrega FULL
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Col 3: Atendimento */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="font-bold uppercase text-[#cfbea9] tracking-wider text-[11px]">
              Atelier Concierge
            </h4>
            <div className="space-y-2 text-[#ede5da]">
              <p>Segunda a Sexta: 09h às 19h</p>
              <p className="font-bold text-[#f5f1e8]">WhatsApp: (38) 99874-5210</p>
              <p className="text-[11px] text-[#cfbea9]">contato@vintamoc.com.br</p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1 text-[10px] bg-white/10 px-2 py-1 rounded-xs text-[#cfbea9]">
                  <ShieldCheck className="w-3 h-3" />
                  Atendimento Especializado
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 3. Payment Methods & Security Seals Strip (Secret Outlet Style) */}
        <div className="mt-12 pt-8 border-t border-[#34241e] flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-[#ede5da]">
          
          {/* Payment Methods */}
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] uppercase text-[#cfbea9] tracking-wider block">
              Formas de Pagamento Seguras:
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[10px]">
              <span className="bg-white/10 px-2.5 py-1 rounded-xs border border-white/10 font-bold">PIX (5% OFF)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-xs border border-white/10">MERCADO PAGO</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-xs border border-white/10">VISA (ATÉ 10X)</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-xs border border-white/10">MASTERCARD</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-xs border border-white/10">BOLETO</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-4 text-[10px]">
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xs">
              <Lock className="w-3.5 h-3.5 text-[#cfbea9]" />
              <span>SSL 256-BIT ENCRYPTED</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#cfbea9]" />
              <span>COMPRA GARANTIDA</span>
            </div>
          </div>

        </div>

        {/* 4. Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-[#34241e] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono text-[#8c7b6d]">
          <p>© 2026 VintaMOC Streetwear Ltda. Todos os direitos reservados.</p>
          <p>Montes Claros - Minas Gerais / Brasil</p>
        </div>

      </div>

    </footer>
  );
}