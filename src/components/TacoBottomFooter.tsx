'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Truck,
  CreditCard,
  RotateCcw,
  ShieldCheck,
  Phone,
  ArrowRight,
  Check,
  Lock,
  Smartphone,
  MessageCircle,
  Mail,
  QrCode
} from 'lucide-react';

export default function TacoBottomFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setName('');
      setEmail('');
    }
  };

  const tacoBenefits = [
    {
      title: '15% OFF',
      subtitle: 'na primeira compra',
      icon: CreditCard
    },
    {
      title: '5% OFF',
      subtitle: 'no pix à vista',
      icon: ShieldCheck
    },
    {
      title: 'Envio FULL',
      subtitle: 'expedição em até 24h',
      icon: Truck
    },
    {
      title: 'WhatsApp',
      subtitle: 'atendimento do ateliê',
      icon: MessageCircle
    },
    {
      title: 'Até 10x sem juros',
      subtitle: 'no cartão de crédito',
      icon: RotateCcw
    }
  ];

  return (
    <footer id="wf-footer" className="w-full bg-[#141210] text-[#EDE6DA] font-sans border-t border-[#B5AA9C]/30">
      
      {/* ========================================================
          1. TACO APP PROMO BANNER (DIRECT TACO SIGNATURE)
          ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full bg-[#1c1815] rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#B5AA9C]/30 shadow-2xl">
          
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-[#B5AA9C] uppercase block">
              NOVO APP VINTAMOC
            </span>
            <h3 className="text-3xl sm:text-5xl font-black uppercase text-[#EDE6DA] font-sans leading-none">
              GANHE 15% OFF
            </h3>
            <p className="text-sm font-bold text-[#B5AA9C]">
              NA SUA PRIMEIRA COMPRA COM O CUPOM <span className="bg-[#C8570F] text-[#EDE6DA] px-2.5 py-0.5 rounded-xs font-mono font-black shadow-xs">APP15</span>
            </p>
          </div>

          {/* App Store & QR Code Badges */}
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <div className="w-24 h-24 bg-[#141210] p-2 border border-[#B5AA9C]/40 rounded-xl shadow-xs flex flex-col items-center justify-center text-center">
              <QrCode className="w-16 h-16 text-[#C8570F]" />
              <span className="text-[8px] font-mono font-bold text-[#B5AA9C] uppercase">Aponte a câmera</span>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="px-4 py-2 bg-[#141210] border border-[#B5AA9C]/40 text-[#EDE6DA] rounded-lg flex items-center gap-2 cursor-pointer shadow-sm hover:border-[#C8570F] transition-colors">
                <Smartphone className="w-4 h-4 text-[#C8570F]" />
                <div className="text-left text-[10px] leading-tight">
                  <span className="block text-[#B5AA9C]">DISPONÍVEL NA</span>
                  <strong className="text-[#EDE6DA] text-xs">Google Play</strong>
                </div>
              </div>

              <div className="px-4 py-2 bg-[#141210] border border-[#B5AA9C]/40 text-[#EDE6DA] rounded-lg flex items-center gap-2 cursor-pointer shadow-sm hover:border-[#C8570F] transition-colors">
                <Smartphone className="w-4 h-4 text-[#C8570F]" />
                <div className="text-left text-[10px] leading-tight">
                  <span className="block text-[#B5AA9C]">BAIXAR NA</span>
                  <strong className="text-[#EDE6DA] text-xs">App Store</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================
          2. TACO BENEFIT CAROUSEL / STRIP (#wf-footer-benefits)
          ======================================================== */}
      <div id="wf-footer-benefits" className="border-y border-[#B5AA9C]/20 bg-[#181513] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {tacoBenefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-2 rounded-xs"
              >
                <div className="w-9 h-9 rounded-full bg-[#141210] border border-[#B5AA9C]/30 flex items-center justify-center flex-shrink-0 text-[#C8570F]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <strong className="text-xs font-black uppercase text-[#EDE6DA] font-sans block">
                    {b.title}
                  </strong>
                  <p className="text-[11px] text-[#B5AA9C] leading-tight font-sans">
                    {b.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================
          3. TACO 6-COLUMN FOOTER WITH MINIMAL NEWSLETTER
          ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          
          {/* Col 1: Newsletter with Clean Underline Inputs (Taco Style) */}
          <div className="space-y-3 lg:col-span-1">
            <h4 className="text-xs font-bold uppercase text-[#EDE6DA] tracking-wider">
              Newsletter
            </h4>
            <p className="text-xs text-[#B5AA9C] leading-relaxed font-sans">
              Cadastre-se e ganhe 15% OFF na primeira compra.
            </p>

            <form onSubmit={handleSubmit} id="wf-footer-newsletter" className="space-y-3 pt-1">
              <div>
                <label className="sr-only" htmlFor="taco-name">Nome</label>
                <input
                  id="taco-name"
                  type="text"
                  required
                  placeholder="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-8 border-b border-[#B5AA9C]/50 bg-transparent px-0 pb-1 text-xs text-[#EDE6DA] placeholder-[#B5AA9C] focus:outline-none focus:border-[#C8570F] transition-colors"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor="taco-email">E-mail</label>
                <input
                  id="taco-email"
                  type="email"
                  required
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-8 border-b border-[#B5AA9C]/50 bg-transparent px-0 pb-1 text-xs text-[#EDE6DA] placeholder-[#B5AA9C] focus:outline-none focus:border-[#C8570F] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 text-xs font-bold uppercase text-[#C8570F] hover:text-[#D96516] transition-colors cursor-pointer pt-1"
              >
                {subscribed ? (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    CUPOM ENVIADO
                  </span>
                ) : (
                  <>
                    <span className="underline underline-offset-4">Cadastre-se</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Col 2: Baixe o APP TACO */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase text-[#EDE6DA] tracking-wider">
              Baixe o APP VintaMOC
            </h4>
            <p className="text-[#B5AA9C] leading-relaxed font-sans">
              Ganhe 15% OFF na primeira compra com cupom APP15.
            </p>
            <div className="space-y-2 pt-1 font-mono">
              <span className="block px-3 py-1.5 bg-[#181513] text-[#EDE6DA] border border-[#B5AA9C]/30 rounded-xs text-[11px] font-bold">
                Google Play Store
              </span>
              <span className="block px-3 py-1.5 bg-[#181513] text-[#EDE6DA] border border-[#B5AA9C]/30 rounded-xs text-[11px] font-bold">
                Apple App Store
              </span>
            </div>
          </div>

          {/* Col 3: Sobre a TACO / VintaMOC */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase text-[#EDE6DA] tracking-wider">
              Sobre a VintaMOC
            </h4>
            <ul className="space-y-2 text-[#B5AA9C] font-sans">
              <li><Link href="/sobre" className="hover:text-[#EDE6DA] transition-colors">Quem somos</Link></li>
              <li><Link href="/sobre" className="hover:text-[#EDE6DA] transition-colors">Nosso Atelier (MG)</Link></li>
              <li><Link href="/sobre" className="hover:text-[#EDE6DA] transition-colors">Sustentabilidade BCI</Link></li>
              <li><Link href="/lookbook" className="hover:text-[#EDE6DA] transition-colors">Lookbook Editorial</Link></li>
              <li><Link href="/sobre" className="hover:text-[#EDE6DA] transition-colors">Trabalhe conosco</Link></li>
            </ul>
          </div>

          {/* Col 4: Minha Conta */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase text-[#EDE6DA] tracking-wider">
              Minha conta
            </h4>
            <ul className="space-y-2 text-[#B5AA9C] font-sans">
              <li><Link href="/rastreio" className="hover:text-[#EDE6DA] transition-colors">Meu perfil</Link></li>
              <li><Link href="/rastreio" className="hover:text-[#EDE6DA] transition-colors">Meus pedidos</Link></li>
              <li><Link href="/rastreio" className="hover:text-[#EDE6DA] transition-colors">Favoritos</Link></li>
            </ul>
          </div>

          {/* Col 5: Suporte */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase text-[#EDE6DA] tracking-wider">
              Suporte
            </h4>
            <ul className="space-y-2 text-[#B5AA9C] font-sans">
              <li><Link href="/duvidas" className="hover:text-[#EDE6DA] transition-colors">Trocas e devoluções</Link></li>
              <li><Link href="/duvidas" className="hover:text-[#EDE6DA] transition-colors">Políticas de privacidade</Link></li>
              <li><Link href="/duvidas" className="hover:text-[#EDE6DA] transition-colors">Dúvidas frequentes</Link></li>
              <li><Link href="/duvidas" className="hover:text-[#EDE6DA] transition-colors">Formas de pagamento</Link></li>
            </ul>
          </div>

          {/* Col 6: Atendimento */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase text-[#EDE6DA] tracking-wider">
              Atendimento
            </h4>
            <div className="space-y-1.5 text-[#B5AA9C] font-sans">
              <p className="text-[11px] text-[#B5AA9C]/80">Dias úteis das 9h às 18h.</p>
              <p className="font-bold text-[#EDE6DA] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#C8570F]" />
                atendimento@vintamoc.com.br
              </p>
              <p className="font-bold text-[#EDE6DA] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#C8570F]" />
                +55 38 99874-5210
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/5538998745210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C8570F] text-[#EDE6DA] hover:bg-[#D96516] text-[11px] font-bold rounded-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp SAC</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================
            4. TACO BOTTOM LETTERING & LEGAL INFORMATION
            ======================================================== */}
        <div className="mt-12 pt-8 border-t border-[#B5AA9C]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          
          {/* Giant TACO Lettering Outline */}
          <div className="text-4xl sm:text-6xl font-black uppercase tracking-[-0.07em] text-[#B5AA9C]/15 font-sans select-none">
            VINTAMOC
          </div>

          {/* Legal Text */}
          <p className="text-xs text-[#B5AA9C] text-center lg:text-left max-w-xl font-sans">
            © VintaMOC Franquia Indústria e Comércio Têxtil Ltda | Montes Claros - MG - CEP 39.400-000 - CNPJ 52.849.201/0001-38. Todos os direitos reservados.
          </p>

          {/* Security and Certification Badges */}
          <div className="flex items-center justify-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 bg-[#181513] px-3 py-1.5 rounded-xs border border-[#B5AA9C]/30 text-[#EDE6DA]">
              <Lock className="w-3 h-3 text-[#C8570F]" />
              <span className="font-bold">SSL 256-BIT</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#181513] px-3 py-1.5 rounded-xs border border-[#B5AA9C]/30 text-[#EDE6DA]">
              <ShieldCheck className="w-3 h-3 text-[#C8570F]" />
              <span className="font-bold">MERCADO PAGO</span>
            </div>
          </div>

        </div>

      </div>

    </footer>
  );
}
