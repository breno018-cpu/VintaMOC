'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  Tag,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CorreiosShippingCalculator from '@/components/CorreiosShippingCalculator';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    shippingCost,
    discountAmount,
    total,
    freeShippingProgress,
    amountNeededForFreeShipping,
    coupon,
    applyCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex justify-end w-full pointer-events-none">
        <div className="pointer-events-auto w-[94%] sm:w-[75%] md:w-[55%] lg:w-[42%] max-w-[460px] bg-white border-l border-[#ede5da] text-[#1d1512] flex flex-col shadow-2xl pb-safe">
          
          {/* Header */}
          <div className="p-5 border-b border-[#ede5da] flex items-center justify-between bg-[#faf8f5]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#1d1512] stroke-[2]" />
              <h2 className="text-xs font-mono font-black uppercase tracking-wider text-[#1d1512]">Sua Sacola // VintaMOC</h2>
              <span className="text-[11px] font-mono bg-[#f5f1e8] text-[#1d1512] border border-[#cfbea9] px-2 py-0.5 font-bold rounded-xs">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-[#8c7b6d] hover:text-[#1d1512] hover:bg-[#ede5da]/50 transition-colors cursor-pointer rounded-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-[#fbf9f5] p-4 border-b border-[#ede5da]">
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium text-[#634636]">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#1d1512]" />
                {amountNeededForFreeShipping > 0 ? (
                  <span>
                    Faltam <strong className="text-[#1d1512] font-mono font-bold">R$ {amountNeededForFreeShipping.toFixed(2).replace('.', ',')}</strong> para <strong className="text-[#1d1512]">Frete Grátis</strong>
                  </span>
                ) : (
                  <span className="text-[#1d1512] font-bold">
                    Frete Grátis Liberado para o seu pedido!
                  </span>
                )}
              </span>
              <span className="font-mono text-[#8c7b6d] text-[11px]">{freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#ede5da] overflow-hidden rounded-xs">
              <div
                className="h-full bg-[#1d1512] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#faf8f5]/50">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#f5f1e8] border border-[#ede5da] flex items-center justify-center mx-auto text-[#8c7b6d]">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-[#1d1512] uppercase tracking-tight">Sua sacola está vazia</h3>
                <p className="text-xs text-[#634636] max-w-xs mx-auto">
                  Explore nosso catálogo e adicione suas peças da coleção Earth & Bone.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs uppercase font-mono tracking-wider transition-colors cursor-pointer rounded-xs"
                >
                  Ver Catálogo
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                  className="flex gap-3 bg-white p-3 border border-[#ede5da] rounded-xs shadow-2xs"
                >
                  <div className="relative w-20 h-24 overflow-hidden bg-[#fbf9f5] border border-[#ede5da] rounded-xs flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-[#1d1512] line-clamp-1 pr-2 uppercase">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.selectedSize, item.selectedColor)
                          }
                          className="text-[#8c7b6d] hover:text-[#1d1512] p-0.5 transition-colors cursor-pointer"
                          title="Remover"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-[#634636] mt-1 font-mono">
                        <span className="font-bold text-[#1d1512] bg-[#f5f1e8] px-1.5 py-0.2 rounded-xs border border-[#cfbea9]">
                          {item.selectedSize}
                        </span>
                        <span>&bull;</span>
                        <span>{item.selectedColor}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center bg-[#fbf9f5] border border-[#cfbea9] rounded-xs">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor, -1)
                          }
                          className="px-2 py-0.5 hover:bg-[#ede5da] text-[#1d1512] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-mono font-bold text-xs text-[#1d1512]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor, 1)
                          }
                          className="px-2 py-0.5 hover:bg-[#ede5da] text-[#1d1512] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right font-mono font-black text-xs text-[#1d1512]">
                        R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#ede5da] bg-white space-y-4">
              
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#8c7b6d] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cupom (ex: VINTA10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full bg-[#fbf9f5] border border-[#cfbea9] text-xs text-[#1d1512] pl-8 pr-3 py-2 focus:outline-none focus:border-[#1d1512] uppercase font-mono rounded-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-xs"
                  >
                    Aplicar
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-[11px] font-mono ${
                      couponFeedback.success ? 'text-[#1d1512] font-bold' : 'text-red-700'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
                {coupon && !couponFeedback && (
                  <p className="text-[11px] text-[#1d1512] font-bold font-mono">
                    Cupom {coupon} ativo!
                  </p>
                )}
              </form>

              {/* Correios Shipping in Bag */}
              <div className="pt-1">
                <CorreiosShippingCalculator productPrice={subtotal} compact />
              </div>

              {/* Price Details */}
              <div className="space-y-1.5 text-xs text-[#634636] pt-2 border-t border-[#ede5da]">
                <div className="flex justify-between font-mono">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#1d1512]">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#1d1512] font-semibold font-mono">
                    <span>Desconto ({coupon})</span>
                    <span className="font-bold">- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}

                <div className="flex justify-between font-mono">
                  <span>Frete Logístico</span>
                  <span className="text-[#1d1512]">
                    {shippingCost === 0 ? (
                      <strong className="text-[#1d1512] bg-[#f5f1e8] px-1.5 py-0.5 rounded-xs border border-[#cfbea9]">GRÁTIS</strong>
                    ) : (
                      `R$ ${shippingCost.toFixed(2).replace('.', ',')}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold text-[#1d1512] pt-2 border-t border-[#ede5da]">
                  <span className="uppercase font-mono">Total</span>
                  <div className="text-right">
                    <span className="font-mono text-base font-black">
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="block text-[10px] font-mono text-[#634636] font-bold">
                      ou até 10x de R$ {(total / 10).toFixed(2).replace('.', ',')} sem juros no Mercado Pago
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Link */}
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-4 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase font-mono tracking-widest text-xs transition-all flex items-center justify-center gap-2 rounded-xs shadow-md cursor-pointer"
              >
                <span>Finalizar Pedido (Sem Login)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="flex flex-col items-center justify-center gap-1 text-[10px] text-[#8c7b6d] pt-1 font-mono">
                <span className="text-[#C8570F] font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-[#C8570F] shrink-0" />
                  <span>Não precisa criar conta ou cadastrar senha</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-[#1d1512]" />
                  <span>Ambiente Criptografado &bull; Certificado SSL</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
