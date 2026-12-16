'use client';

import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function VintaMocWhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappNumber = '5538999999999'; // Montes Claros DDD 38
  const defaultMessage = encodeURIComponent('Olá equipe VintaMOC! Gostaria de tirar uma dúvida sobre caimento e tamanhos das peças.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-30 font-sans">
      
      {/* Floating Card Popup */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 bg-white border border-[#B5AA9C]/40 shadow-2xl rounded-xs p-4 text-[#141210] space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between border-b border-[#B5AA9C]/40 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-pulse" />
              <strong className="text-xs font-mono font-bold uppercase tracking-wider text-[#141210]">
                Ateliê VintaMOC
              </strong>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#A89F82] hover:text-[#141210] p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#141210]/80 leading-relaxed">
            Dúvidas sobre o caimento boxy, gramatura da malha ou prazos de envio? Nosso time de alfaiataria em Montes Claros responde em instantes.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 bg-[#C8570F] hover:bg-[#D96516] text-[#EDE6DA] text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>Iniciar Conversa no WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#A89F82] pt-1">
            <ShieldCheck className="w-3 h-3 text-[#141210]" />
            <span>Atendimento Oficial Direto da Fábrica</span>
          </div>
        </div>
      )}

      {/* Floating Pill Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] border border-[#B5AA9C]/40 rounded-full shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer font-mono text-xs uppercase font-bold tracking-wider"
        aria-label="Atendimento via WhatsApp"
      >
        <MessageCircle className="w-4 h-4 text-[#EDE6DA]" />
        <span className="hidden sm:inline">Dúvidas? Fale Conosco</span>
        <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-ping" />
      </button>

    </div>
  );
}
