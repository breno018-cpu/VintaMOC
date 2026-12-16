'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, CreditCard, Lock, Shirt, MapPin, ArrowRight } from 'lucide-react';
import VintaMocBrandMark from './VintaMocBrandMark';

export default function MercadoLivreFooter() {
  return (
    <footer className="bg-[#1a120e] text-[#cfbea9] text-xs mt-16 font-sans border-t border-[#2e1f18]">
      
      {/* 4 Pillars of VintaMOC */}
      <div className="bg-[#241712] border-b border-[#2e1f18] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[#f5f1e8] font-mono">
            
            <div className="flex items-start gap-3.5 p-4 rounded-xs bg-[#1a120e] border border-[#34241e]">
              <Shirt className="w-5 h-5 text-[#cfbea9] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">Algodão 260g Real</h4>
                <p className="text-[11px] text-[#cfbea9] mt-1 leading-snug">
                  Malhas encorpadas fio 20.1 pré-lavadas que não deformam e não marcam.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xs bg-[#1a120e] border border-[#34241e]">
              <Truck className="w-5 h-5 text-[#cfbea9] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">Despacho FULL Imediato</h4>
                <p className="text-[11px] text-[#cfbea9] mt-1 leading-snug">
                  Estoque físico integrado com saída diária para todo o Brasil.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xs bg-[#1a120e] border border-[#34241e]">
              <CreditCard className="w-5 h-5 text-[#cfbea9] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">Pix 5% OFF ou 10x</h4>
                <p className="text-[11px] text-[#cfbea9] mt-1 leading-snug">
                  Checkout seguro Mercado Pago com aprovação instantânea.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xs bg-[#1a120e] border border-[#34241e]">
              <RotateCcw className="w-5 h-5 text-[#cfbea9] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">30 Dias de Troca</h4>
                <p className="text-[11px] text-[#cfbea9] mt-1 leading-snug">
                  Primeira troca 100% gratuita sem burocracia se o tamanho não ficar perfeito.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links & Brand Stamp */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex flex-col">
              <span className="text-2xl font-black uppercase tracking-[-0.05em] text-[#f5f1e8] font-sans">
                VINTAMOC
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#9e7456] font-bold mt-1">
                Raw Earth & Bone Streetwear
              </span>
            </div>
            <p className="text-xs text-[#cfbea9] leading-relaxed font-sans">
              Desenvolvida em Montes Claros - MG. O equilíbrio perfeito entre o corte boxy americano dos anos 90, densidade de tecido e tons terrosos autênticos.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#f5f1e8]">
              <MapPin className="w-3.5 h-3.5 text-[#9e7456]" />
              <span>Montes Claros - MG &bull; Brasil</span>
            </div>
          </div>

          {/* Col 2: Coleções */}
          <div className="space-y-3 font-mono">
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">
              Coleções
            </h5>
            <ul className="space-y-2 text-xs text-[#cfbea9]">
              <li><Link href="/catalogo?categoria=camisetas" className="hover:text-white transition-colors">Camisetas Heavy 260g</Link></li>
              <li><Link href="/catalogo?categoria=moletons" className="hover:text-white transition-colors">Moletons Boxy 400g</Link></li>
              <li><Link href="/catalogo?categoria=calcas" className="hover:text-white transition-colors">Calças Cargo & Skate</Link></li>
              <li><Link href="/catalogo?categoria=jaquetas" className="hover:text-white transition-colors">Jaquetas & Outerwear</Link></li>
              <li><Link href="/catalogo?categoria=acessorios" className="hover:text-white transition-colors">Acessórios & Bags</Link></li>
            </ul>
          </div>

          {/* Col 3: Institucional & Ajuda */}
          <div className="space-y-3 font-mono">
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">
              Institucional
            </h5>
            <ul className="space-y-2 text-xs text-[#cfbea9]">
              <li><Link href="/lookbook" className="hover:text-white transition-colors text-white font-bold">Lookbook 90s</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition-colors">Manifesto da Marca</Link></li>
              <li><Link href="/rastreio" className="hover:text-white transition-colors">Rastreamento de Pedido</Link></li>
              <li><Link href="/duvidas" className="hover:text-white transition-colors">Perguntas Frequentes</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors text-[#8c7b6d]">Painel do Vendedor</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3 font-mono">
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">
              Drops & Lançamentos
            </h5>
            <p className="text-[11px] text-[#cfbea9] leading-relaxed font-sans">
              Cadastre-se para receber aviso antecipado de novas tiragens limitadas em tons terrosos e cupons exclusivos.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <input
                type="email"
                placeholder="seu.email@exemplo.com"
                className="w-full bg-[#241712] border border-[#34241e] text-xs px-3 py-2 rounded-xs text-[#f5f1e8] placeholder-[#8c7b6d] focus:outline-none focus:border-[#9e7456] font-mono"
              />
              <button className="px-3 py-2 bg-[#9e7456] hover:bg-[#855e42] text-white font-bold rounded-xs transition-colors cursor-pointer">
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Brand Mark */}
        <div className="pt-8 border-t border-[#2e1f18] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] font-mono text-[#8c7b6d]">
          <div className="flex items-center gap-3">
            <span>&copy; 2026 VintaMOC &bull; Todos os direitos reservados.</span>
            <span>&bull;</span>
            <span>CNPJ: 45.123.890/0001-44</span>
          </div>

          <div className="flex items-center gap-4 text-[#cfbea9]">
            <Link href="/duvidas" className="hover:text-white transition-colors">Privacidade</Link>
            <Link href="/duvidas" className="hover:text-white transition-colors">Termos de Uso</Link>
            <Link href="/rastreio" className="hover:text-white transition-colors">Rastreamento</Link>
          </div>
        </div>

      </div>

    </footer>
  );
}
