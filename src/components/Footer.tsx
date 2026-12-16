'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  MessageCircle,
  Mail,
  MapPin,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-neutral-600 border-t border-neutral-200 text-xs">
      
      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl font-black tracking-[-0.05em] uppercase font-sans text-neutral-950">
                VINTAMOC
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-semibold -mt-1">
                Studio &bull; Brasil
              </span>
            </Link>

            <p className="text-xs text-neutral-500 leading-relaxed max-w-sm">
              Criada para quem valoriza a verdadeira alfaiataria streetwear: modelagens boxy, algodão 260g/m² estonado e acabamentos reforçados. Consolidada no Mercado Livre com nota máxima, hoje entregamos em todo o Brasil na nossa loja oficial.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-neutral-700 hover:text-black hover:border-black transition-colors"
                title="Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/5538999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center text-neutral-700 hover:text-black hover:border-black transition-colors"
                title="WhatsApp Suporte"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://lista.mercadolivre.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 h-8 rounded-full bg-neutral-100 border border-neutral-300 flex items-center gap-1 text-[11px] text-neutral-700 hover:text-black hover:border-black transition-colors font-medium"
                title="Loja no Mercado Livre"
              >
                <span>ML Oficial</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Links 1: Navegação */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Categorias
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/#catalogo" className="hover:text-black transition-colors">
                  Camisetas Heavyweight
                </Link>
              </li>
              <li>
                <Link href="/#catalogo" className="hover:text-black transition-colors">
                  Moletons Boxy
                </Link>
              </li>
              <li>
                <Link href="/#catalogo" className="hover:text-black transition-colors">
                  Calças Cargo & Denim
                </Link>
              </li>
              <li>
                <Link href="/#catalogo" className="hover:text-black transition-colors">
                  Jaquetas & Acessórios
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-black transition-colors">
                  História da Marca
                </Link>
              </li>
            </ul>
          </div>

          {/* Links 2: Atendimento */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Atendimento
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-neutral-500">Seg. a Sex. das 09h às 18h</span>
              </li>
              <li>
                <a
                  href="https://wa.me/5538999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black flex items-center gap-1 text-neutral-700 font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-neutral-800" />
                  WhatsApp: (38) 99999-9999
                </a>
              </li>
              <li>
                <a href="mailto:contato@vintamoc.com.br" className="hover:text-black flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  contato@vintamoc.com.br
                </a>
              </li>
              <li className="pt-1">
                <span className="flex items-center gap-1 text-neutral-500">
                  <MapPin className="w-3.5 h-3.5 text-neutral-700" />
                  Montes Claros - MG &bull; Brasil
                </span>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-block text-neutral-400 hover:text-black font-mono text-[11px] underline"
                >
                  Acesso Restrito do Lojista
                </Link>
              </li>
            </ul>
          </div>

          {/* Payments & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Pagamento & Envio
            </h4>
            <div className="space-y-2 text-[11px] text-neutral-600">
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-neutral-900 font-mono font-bold">
                  PIX
                </span>
                <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-neutral-700 font-mono">
                  Cartão 6x
                </span>
                <span className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-neutral-700 font-mono">
                  Mercado Pago
                </span>
              </div>

              <div className="pt-3 border-t border-neutral-200 space-y-1">
                <div className="flex items-center gap-1.5 text-neutral-800 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Checkout Criptografado SSL</span>
                </div>
                <div className="flex items-center gap-1.5 text-neutral-600">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Envio com seguro via Correios</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-200 bg-neutral-50 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-500 text-[11px]">
          <div>
            &copy; 2026 VintaMOC &bull; Todos os direitos reservados. CNPJ: 45.123.789/0001-90.
          </div>
          <div>
            Loja Oficial VintaMOC &bull; Origem Mercado Livre para o Brasil.
          </div>
        </div>
      </div>
    </footer>
  );
}
