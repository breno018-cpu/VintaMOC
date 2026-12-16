'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  Star,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Ruler,
  MessageSquare,
  Send,
  CornerDownRight,
  Maximize2,
  ArrowRight
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useProductTransition } from '@/context/ProductTransitionContext';
import SizeGuideModal from './SizeGuideModal';
import VintaMocBrandMark from './VintaMocBrandMark';
import CorreiosShippingCalculator from './CorreiosShippingCalculator';
import Link from 'next/link';

interface MercadoLivreProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MercadoLivreProductModal({
  product,
  isOpen,
  onClose
}: MercadoLivreProductModalProps) {
  const router = useRouter();
  const { addToCart, buyNow } = useCart();
  const { navigateToProduct } = useProductTransition();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('Padrão');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Q&A simulation
  const [questionInput, setQuestionInput] = useState('');
  const [questions, setQuestions] = useState([
    {
      q: 'Tem a pronta entrega? O envio é pelo FULL do Mercado Livre?',
      a: 'Olá! Sim, temos estoque a pronta entrega e o envio é 100% pelo FULL do Mercado Livre com nota fiscal e saída no mesmo dia.',
      date: 'Há 2 dias'
    },
    {
      q: 'A modelagem é bem oversized mesmo ou melhor pedir um número maior?',
      a: 'Olá! Nossas peças já possuem corte boxy oversized padrão de fábrica. Se quiser o fit tradicional streetwear, pegue seu tamanho de costume.',
      date: 'Há 5 dias'
    }
  ]);

  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0]?.name || 'Padrão');
      setSelectedImgIndex(0);
      setQuantity(1);
      setIsAdded(false);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 500);
  };

  const handleBuyNow = () => {
    if (!product) return;
    buyNow(product, selectedSize, selectedColor, quantity);
    onClose();
    router.push('/checkout');
  };

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    setQuestions((prev) => [
      {
        q: questionInput,
        a: 'Olá! Obrigado pela pergunta. Nossa equipe da VintaMOC responde em até 15 minutos em horário comercial.',
        date: 'Agora'
      },
      ...prev
    ]);
    setQuestionInput('');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-2xs overflow-y-auto animate-in fade-in duration-150">
        <div
          className="relative w-full max-w-5xl bg-[#f5f5f5] shadow-2xl my-auto text-[#333333] border border-neutral-300 rounded-xs overflow-hidden max-h-[92vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar Earth & Bone */}
          <div className="bg-[#1d1512] px-4 py-3 flex items-center justify-between border-b border-[#34241e]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8570F]" />
              <span className="font-mono font-bold text-xs uppercase tracking-wider text-[#f5f1e8]">
                VintaMOC // Painel Técnico Maximizado da Peça
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateToProduct(product);
                }}
                className="flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-[#C8570F] text-white hover:text-white rounded-full font-mono text-[10.5px] uppercase font-bold transition-all cursor-pointer border border-white/20"
                title="Maximizar para catálogo completo da peça (com animação)"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Maximizar Página</span>
              </button>

              <button
                onClick={onClose}
                className="p-1 rounded-full text-[#cfbea9] hover:text-[#f5f1e8] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Fechar Painel"
                title="Fechar Painel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Main Body */}
          <div className="p-4 sm:p-6 overflow-y-auto bg-white flex-1 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Gallery & Details (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Image Showcase */}
                <div className="flex flex-col-reverse sm:flex-row gap-4">
                  {/* Thumbnails */}
                  {product.images.length > 1 && (
                    <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible">
                      {product.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImgIndex(idx)}
                          className={`relative w-16 h-16 rounded-xs overflow-hidden border-2 flex-shrink-0 transition-all ${
                            selectedImgIndex === idx
                              ? 'border-[#1d1512]'
                              : 'border-[#ede5da] opacity-70 hover:opacity-100'
                          }`}
                        >
                          <Image src={img} alt="Thumb" fill className="object-cover" unoptimized />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Big Image */}
                  <div className="relative aspect-square w-full bg-[#f8f5ee] border border-[#ede5da] rounded-xs overflow-hidden">
                    <Image
                      src={product.images[selectedImgIndex] || product.images[0]}
                      alt={product.name}
                      fill
                      className="object-contain p-4"
                      unoptimized
                    />

                    {discountPercent > 0 && (
                      <span className="absolute top-3 left-3 bg-[#1d1512] text-[#f5f1e8] text-xs font-mono font-bold px-2 py-0.5 rounded-xs">
                        {discountPercent}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Características Principais (ML Table) */}
                <div className="space-y-3 pt-4 border-t border-[#ededed]">
                  <h3 className="font-bold text-sm text-[#333333]">
                    Características principais
                  </h3>
                  <div className="border border-[#ededed] rounded-xs overflow-hidden text-xs">
                    <table className="w-full text-left divide-y divide-[#ededed]">
                      <tbody>
                        <tr className="bg-[#f5f5f5]">
                          <td className="p-2.5 font-bold w-1/3 text-[#666666]">Marca</td>
                          <td className="p-2.5 font-medium text-[#333333]">VintaMOC</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-bold text-[#666666]">Modelo</td>
                          <td className="p-2.5 font-medium text-[#333333]">Heavyweight Boxy Streetwear</td>
                        </tr>
                        <tr className="bg-[#f5f5f5]">
                          <td className="p-2.5 font-bold text-[#666666]">Composição</td>
                          <td className="p-2.5 font-medium text-[#333333]">{product.material}</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-bold text-[#666666]">Gênero</td>
                          <td className="p-2.5 font-medium text-[#333333]">Sem gênero / Unissex</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* VintaMoc Technical Garment Spec Sheet */}
                  <VintaMocBrandMark variant="spec-sheet" />
                </div>

                {/* Descrição do Produto */}
                <div className="space-y-2 pt-2 border-t border-[#ededed]">
                  <h3 className="font-bold text-sm text-[#333333]">Descrição</h3>
                  <p className="text-xs text-[#666666] leading-relaxed whitespace-pre-line">
                    {product.description}
                  </p>
                </div>

                {/* Perguntas e Respostas (ML Q&A) */}
                <div className="space-y-4 pt-4 border-t border-[#ede5da]">
                  <h3 className="font-bold text-sm text-[#1d1512] flex items-center gap-1.5 uppercase font-mono">
                    <MessageSquare className="w-4 h-4 text-[#634636]" />
                    Perguntas sobre a peça
                  </h3>

                  <form onSubmit={handleAskQuestion} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Escreva uma pergunta técnica..."
                      value={questionInput}
                      onChange={(e) => setQuestionInput(e.target.value)}
                      className="flex-1 p-2.5 bg-[#fbf9f5] border border-[#cfbea9] rounded-xs text-xs focus:outline-none focus:border-[#1d1512] text-[#1d1512]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs uppercase font-mono rounded-xs flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>Perguntar</span>
                    </button>
                  </form>

                  {/* List of Questions */}
                  <div className="space-y-3 pt-2 text-xs">
                    {questions.map((item, i) => (
                      <div key={i} className="space-y-1">
                        <p className="font-medium text-[#333333]">{item.q}</p>
                        <p className="text-[#666666] pl-3 border-l-2 border-[#ededed] flex items-start gap-1.5">
                          <CornerDownRight className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0 mt-0.5" />
                          <span>{item.a}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Buy Box do Mercado Livre (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Buy Box Container */}
                <div className="border border-[#ededed] rounded-xs p-5 space-y-4 bg-white shadow-xs">
                  
                  {/* Condition & Sales Count */}
                  <div className="text-[11px] text-[#999999] flex items-center gap-1">
                    <span>Novo</span>
                    <span>|</span>
                    <span>+{product.mercadoLivreSales || '10mil'} vendidos</span>
                  </div>

                  {/* Title */}
                  <h1 className="text-xl font-black text-[#1d1512] leading-snug uppercase tracking-[-0.03em]">
                    {product.name}
                  </h1>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 text-xs text-[#1d1512]">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#1d1512]" />
                      ))}
                    </div>
                    <span className="font-bold text-[#1d1512]">{product.rating.toFixed(1)}</span>
                    <span className="text-[#8c7b6d]">({product.reviewsCount} avaliações)</span>
                  </div>

                  {/* Price Block */}
                  <div className="space-y-1 pt-1 font-mono">
                    {product.originalPrice && (
                      <div className="text-xs text-[#8c7b6d] line-through">
                        R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                      </div>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#1d1512]">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                      {discountPercent > 0 && (
                        <span className="text-sm font-bold text-[#634636]">
                          {discountPercent}% OFF
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#634636] font-normal">
                      em <strong className="font-semibold text-[#1d1512]">10x R$ {installmentVal}</strong> sem juros
                    </div>
                  </div>

                  {/* Correios Shipping Calculation Component */}
                  <div className="pt-1">
                    <CorreiosShippingCalculator productPrice={product.price} compact />
                  </div>

                  {/* Cor com Paleta 90s */}
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[#634636] font-mono">
                      Cor: <strong className="text-[#1d1512]">{selectedColor}</strong>
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setSelectedColor(c.name)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs border rounded-xs transition-all ${
                            selectedColor === c.name
                              ? 'border-[#1d1512] bg-[#f8f5ee] text-[#1d1512] font-bold shadow-xs ring-1 ring-[#1d1512]'
                              : 'border-[#ede5da] text-[#634636] hover:border-[#1d1512]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-neutral-300 shadow-2xs inline-block"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tamanho */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center font-mono">
                      <span className="text-[#634636]">Tamanho Boxy: <strong className="text-[#1d1512]">{selectedSize}</strong></span>
                      <button
                        onClick={() => setSizeGuideOpen(true)}
                        className="text-[#634636] hover:text-[#1d1512] underline text-[11px]"
                      >
                        Guia de medidas
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`w-9 h-9 text-xs font-mono font-bold border rounded-xs transition-all ${
                            selectedSize === s
                              ? 'border-[#1d1512] bg-[#1d1512] text-[#f5f1e8]'
                              : 'border-[#ede5da] text-[#634636] hover:border-[#1d1512]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Estoque disponível */}
                  <div className="text-xs text-[#333333] pt-1">
                    <span className="font-bold">Estoque disponível</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[#666666]">Quantidade:</span>
                      <select
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="p-1 border border-[#cccccc] text-xs font-bold rounded-xs focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} unidade{num > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                      <span className="text-[11px] text-[#999999]">(+50 disponíveis)</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="space-y-2 pt-2">
                    <button
                      onClick={handleBuyNow}
                      className="w-full py-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors shadow-sm cursor-pointer"
                    >
                      Comprar agora
                    </button>

                    <button
                      onClick={handleAddToCart}
                      className="w-full py-3 bg-white hover:bg-[#f5f1e8] text-[#1d1512] border border-[#ede5da] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                          <span>Adicionado à sacola!</span>
                        </>
                      ) : (
                        <span>Adicionar ao carrinho</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigateToProduct(product);
                      }}
                      className="w-full py-3 bg-[#1d1512] hover:bg-[#C8570F] text-white hover:text-white font-black text-xs uppercase font-mono tracking-wider rounded-xs transition-all text-center flex items-center justify-center gap-2 border border-black cursor-pointer shadow-md hover:scale-[1.01]"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>Ver Catálogo Completo da Peça (Com Animação)</span>
                    </button>
                  </div>

                  {/* Seller Guarantees */}
                  <div className="pt-3 border-t border-[#ede5da] space-y-2 text-[11px] text-[#634636] font-mono">
                    <div className="flex items-start gap-2">
                      <RotateCcw className="w-4 h-4 text-[#634636] flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#1d1512]">Primeira troca grátis.</strong> 30 dias a partir do recebimento.
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#634636] flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#1d1512]">Compra Segura com Mercado Pago.</strong> Receba seu pedido ou devolvemos o dinheiro.
                      </span>
                    </div>
                  </div>

                </div>

                {/* VintaMoc Guarantee & Craftsmanship Box */}
                <div className="border border-[#ede5da] rounded-xs p-4 bg-[#f8f5ee] space-y-2.5 text-xs font-mono">
                  <div className="flex items-center justify-between border-b border-[#ede5da] pb-2">
                    <span className="font-bold text-[#1d1512] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#634636]" />
                      Padrão VintaMOC
                    </span>
                    <span className="text-[10px] text-[#8c7b6d] uppercase font-bold">Montes Claros - MG</span>
                  </div>
                  
                  <div className="space-y-1.5 text-[11px] text-[#634636]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
                      <span>Algodão Sustentável BCI 260g/m² & 400g/m²</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
                      <span>Gola canelada 3cm 2x1 anti-esgarçamento</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
                      <span>Despacho imediato direto da confecção</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
                      <span>Expedição ágil com rastreamento em tempo real</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        defaultCategory={product.category}
      />
    </>
  );
}
