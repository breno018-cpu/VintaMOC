'use client';

import React, { useState } from 'react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function VintaMocWhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const { storeSettings } = useStore();

  const whatsappNumber = (storeSettings?.whatsappNumber || '5538998745210').replace(/\D/g, '');
  const defaultMessage = encodeURIComponent(
    'Olá equipe VintaMOC! Gostaria de tirar uma dúvida sobre tamanhos e peças.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-3.5 sm:right-6 z-30 font-sans">
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 bg-white border border-[#B5AA9C]/50 shadow-xl rounded-xl p-4 text-[#141210] space-y-3">
          <div className="flex items-center justify-between border-b border-[#EDE6DA] pb-2.5">
            <strong className="text-xs font-mono font-bold uppercase tracking-wider text-[#141210]">
              Atendimento VintaMOC
            </strong>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-[#141210]/50 hover:text-[#141210] p-1 cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#141210]/75 leading-relaxed">
            Precisa de ajuda com medidas, envio ou pedidos? Fale direto com nossa equipe no WhatsApp.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>Conversar no WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] rounded-full shadow-lg transition-colors cursor-pointer font-mono text-xs uppercase font-bold tracking-wider active:scale-95"
        aria-label="Atendimento via WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#EDE6DA]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
