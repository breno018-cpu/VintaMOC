'use client';

import React, { useState } from 'react';
import { X, Tag, Check, Copy } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CuponsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MercadoLivreCuponsModal({ isOpen, onClose }: CuponsModalProps) {
  const { applyCoupon, coupon } = useCart();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const couponsList = [
    {
      code: 'FREEDAY',
      title: 'BLACK FREE DAY • 15% OFF + FRETE GRÁTIS',
      desc: 'Cupom oficial Black Free Day. Frete 100% grátis sem valor mínimo + 15% de desconto.',
      discount: '15% OFF + FRETE GRÁTIS',
      expires: 'Válido durante o Black Free Day'
    },
    {
      code: 'VINTA10',
      title: '10% OFF na Primeira Compra',
      desc: 'Válido em todos os produtos da Loja Oficial VintaMOC sem valor mínimo.',
      discount: '10% OFF',
      expires: 'Expira hoje'
    },
    {
      code: 'VINTA15',
      title: '15% OFF VIP Streetwear',
      desc: 'Desconto especial para pedidos com mais de 2 peças ou acima de R$ 250.',
      discount: '15% OFF',
      expires: 'Válido por tempo limitado'
    }
  ];

  const handleApply = (code: string) => {
    applyCoupon(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-md bg-white border border-[#ede5da] rounded-xs shadow-2xl p-6 text-[#1d1512] space-y-4 font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b border-[#ede5da] pb-3">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#1d1512]" />
            <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-[#1d1512]">Cupons da Coleção // VintaMOC</h3>
          </div>
          <button onClick={onClose} className="text-[#8c7b6d] hover:text-[#1d1512] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#634636]">
          Resgate cupons autênticos para aplicar descontos automáticos na sua sacola de compras:
        </p>

        <div className="space-y-3">
          {couponsList.map((c) => (
            <div
              key={c.code}
              className={`p-4 border rounded-xs relative flex flex-col justify-between gap-3 ${
                coupon === c.code
                  ? 'border-[#1d1512] bg-[#f5f1e8]'
                  : 'border-[#ede5da] bg-[#fbf9f5]'
              }`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-base font-black text-[#1d1512] font-mono">
                    {c.discount}
                  </span>
                  <span className="text-[10px] text-[#8c7b6d] uppercase font-bold font-mono">
                    {c.expires}
                  </span>
                </div>
                <h4 className="font-bold text-xs text-[#1d1512] mt-1 uppercase">{c.title}</h4>
                <p className="text-[11px] text-[#634636] mt-0.5">{c.desc}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#ede5da]">
                <span className="font-mono font-bold text-xs bg-white px-2 py-1 border border-[#cfbea9] rounded-xs text-[#1d1512]">
                  {c.code}
                </span>

                <button
                  onClick={() => handleApply(c.code)}
                  className={`px-4 py-1.5 text-xs font-mono font-bold uppercase rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                    coupon === c.code || copiedCode === c.code
                      ? 'bg-[#1d1512] text-[#f5f1e8]'
                      : 'bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8]'
                  }`}
                >
                  {coupon === c.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C8570F] stroke-[3]" />
                      <span>Cupom Aplicado</span>
                    </>
                  ) : copiedCode === c.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C8570F] stroke-[3]" />
                      <span>Aplicado!</span>
                    </>
                  ) : (
                    <span>Resgatar Cupom</span>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={onClose}
            className="text-xs font-mono text-[#8c7b6d] hover:text-[#1d1512] uppercase underline cursor-pointer"
          >
            Fechar janela
          </button>
        </div>
      </div>
    </div>
  );
}
