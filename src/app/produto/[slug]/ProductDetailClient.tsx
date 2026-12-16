'use client';

import React, { useState } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Star,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Ruler,
  MessageSquare,
  CornerDownRight,
  ArrowRight
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';
import SizeGuideModal from '@/components/SizeGuideModal';
import VintaMocBrandMark from '@/components/VintaMocBrandMark';
import VintaMocWhatsAppFloat from '@/components/VintaMocWhatsAppFloat';
import VintaMocRecentSalesToast from '@/components/VintaMocRecentSalesToast';
import CorreiosShippingCalculator from '@/components/CorreiosShippingCalculator';

interface ProductDetailClientProps {
  slug: string;
  initialProduct: Product | null;
}

export default function ProductDetailClient({ slug, initialProduct }: ProductDetailClientProps) {
  const router = useRouter();
  const { products } = useStore();
  const product = products.find((p) => p.slug === slug) || initialProduct;

  const { addToCart, buyNow } = useCart();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0]?.name || 'Padrão');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Q&A simulation
  const [questionInput, setQuestionInput] = useState('');
  const [questions, setQuestions] = useState([
    {
      q: 'Tem a pronta entrega? O envio é pelo FULL do Mercado Livre?',
      a: 'Olá! Sim, temos estoque a pronta entrega e o envio é 100% pelo FULL com saída no mesmo dia.',
      date: 'Há 2 dias'
    },
    {
      q: 'A modelagem é bem oversized mesmo ou melhor pedir um número maior?',
      a: 'Olá! Nossas peças já possuem corte boxy oversized padrão de fábrica. Se quiser o fit tradicional streetwear, pegue seu tamanho de costume.',
      date: 'Há 5 dias'
    }
  ]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#EDE6DA] text-[#141210] flex flex-col items-center justify-center p-6 text-center space-y-4 font-mono">
        <h1 className="text-2xl font-black uppercase">Peça não encontrada</h1>
        <p className="text-xs text-[#141210]/70">Este anúncio pode ter sido removido ou pausado no painel administrativo.</p>
        <NextLink
          href="/"
          className="px-6 py-3 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] text-xs font-bold uppercase rounded-xs transition-colors"
        >
          Voltar para a Loja
        </NextLink>
      </div>
    );
  }

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    buyNow(product, selectedSize, selectedColor, quantity);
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
    <div className="min-h-screen bg-[#faf8f5] text-[#1d1512] flex flex-col justify-between font-sans">
      <VintaMocHeader />

      <main className="vinta-container py-4 sm:py-6 pb-24 lg:pb-8 space-y-4">
        {/* Breadcrumb Navigation Earth & Bone */}
        <div className="text-[11px] text-[#8c7b6d] flex flex-wrap items-center gap-1.5 pt-1 uppercase font-mono">
          <NextLink href="/" className="hover:text-[#1d1512] font-bold text-[#1d1512]">
            Início
          </NextLink>
          <span>/</span>
          <NextLink href="/#catalogo" className="hover:text-[#1d1512] text-[#634636]">
            {product.category}
          </NextLink>
          <span>/</span>
          <strong className="text-[#1d1512] font-semibold">{product.name}</strong>
        </div>

        {/* Main Product Box Container */}
        <div className="bg-white border border-[#ede5da] rounded-xs p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* Left 7 cols: Gallery, Characteristics, Q&A */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Image Gallery */}
              <div className="flex flex-col-reverse sm:flex-row gap-4">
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

                <div className="relative aspect-square w-full bg-[#fbf9f5] border border-[#ede5da] rounded-xs overflow-hidden">
                  <Image
                    src={product.images[selectedImgIndex] || product.images[0]}
                    alt={product.name}
                    fill
                    priority
                    className="object-contain p-4"
                    unoptimized
                  />

                  {discountPercent > 0 && (
                    <span className="absolute top-3 left-3 bg-[#1d1512] text-[#f5f1e8] text-[10px] font-mono font-bold px-2 py-0.5 rounded-xs tracking-wider">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>
              </div>

              {/* Características Principais */}
              <div className="space-y-3 pt-6 border-t border-[#ede5da]">
                <h3 className="font-bold text-xs uppercase tracking-wider font-mono text-[#1d1512]">
                  Especificações do Padrão Têxtil
                </h3>
                <div className="border border-[#ede5da] rounded-xs overflow-hidden text-xs">
                  <table className="w-full text-left divide-y divide-[#ede5da]">
                    <tbody>
                      <tr className="bg-[#fbf9f5]">
                        <td className="p-2.5 font-bold w-1/3 text-[#634636]">Marca Autoral</td>
                        <td className="p-2.5 font-medium text-[#1d1512]">VintaMOC // Montes Claros</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-[#634636]">Modelagem</td>
                        <td className="p-2.5 font-medium text-[#1d1512]">Heavyweight Boxy Streetwear (260 GSM a 400 GSM)</td>
                      </tr>
                      <tr className="bg-[#fbf9f5]">
                        <td className="p-2.5 font-bold text-[#634636]">Composição</td>
                        <td className="p-2.5 font-medium text-[#1d1512]">{product.material}</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-[#634636]">Paleta Têxtil</td>
                        <td className="p-2.5 font-medium text-[#1d1512]">Raw Earth & Bone (Tonalidades Minerais e Naturais)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* VintaMoc Technical Garment Spec Sheet */}
                <VintaMocBrandMark variant="spec-sheet" />
              </div>

              {/* Descrição */}
              <div className="space-y-2 pt-2 border-t border-[#ede5da]">
                <h3 className="font-bold text-xs uppercase tracking-wider font-mono text-[#1d1512]">Descrição da Peça</h3>
                <p className="text-xs text-[#634636] leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>

              {/* Perguntas e respostas */}
              <div className="space-y-4 pt-6 border-t border-[#ede5da]">
                <h3 className="font-bold text-xs uppercase tracking-wider font-mono text-[#1d1512] flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#1d1512]" />
                  Perguntas e respostas sobre o Drop
                </h3>

                <form onSubmit={handleAskQuestion} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Escreva uma pergunta técnica para a VintaMOC..."
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    className="flex-1 p-2.5 bg-[#fbf9f5] border border-[#cfbea9] rounded-xs text-xs focus:outline-none focus:border-[#1d1512] text-[#1d1512]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs font-mono uppercase rounded-xs transition-colors cursor-pointer"
                  >
                    Perguntar
                  </button>
                </form>

                <div className="space-y-3 pt-2 text-xs">
                  {questions.map((item, i) => (
                    <div key={i} className="space-y-1">
                      <p className="font-medium text-[#1d1512]">{item.q}</p>
                      <p className="text-[#634636] pl-3 border-l-2 border-[#cfbea9] flex items-start gap-1.5">
                        <CornerDownRight className="w-3.5 h-3.5 text-[#9e7456] flex-shrink-0 mt-0.5" />
                        <span>{item.a}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right 5 cols: Buy Box & Seller Box */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="border border-[#ede5da] rounded-xs p-5 space-y-4 bg-white shadow-sm">
                
                <div className="text-[11px] text-[#8c7b6d] flex items-center gap-1 font-mono uppercase">
                  <span>Edição Limitada</span>
                  <span>|</span>
                  <span>+{product.mercadoLivreSales || '10mil'} unidades entregues</span>
                </div>

                <h1 className="text-xl font-black text-[#1d1512] uppercase tracking-tight leading-snug">
                  {product.name}
                </h1>

                <div className="flex items-center gap-1 text-xs">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#1d1512] text-[#1d1512]" />
                    ))}
                  </div>
                  <span className="font-bold text-[#1d1512]">{product.rating.toFixed(1)}</span>
                  <span className="text-[#8c7b6d]">({product.reviewsCount} avaliações verificadas)</span>
                </div>

                {/* Preço */}
                <div className="space-y-1 pt-1">
                  {product.originalPrice && (
                    <div className="text-xs text-[#8c7b6d] line-through font-mono">
                      R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                    </div>
                  )}
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black tracking-tight text-[#1d1512]">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    {discountPercent > 0 && (
                      <span className="text-xs font-mono font-bold text-[#1d1512] bg-[#f5f1e8] px-2 py-0.5 rounded-xs border border-[#cfbea9]">
                        {discountPercent}% OFF
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#634636] font-mono">
                    ou em até <strong className="font-bold text-[#1d1512]">10x de R$ {installmentVal}</strong> sem juros
                  </div>
                  <div className="text-[11px] font-mono font-bold text-[#1d1512] bg-[#f5f1e8] p-1.5 rounded-xs border border-[#ede5da] mt-1 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#1d1512] fill-[#1d1512]" />
                    <span>5% OFF à vista no Pix (R$ {(product.price * 0.95).toFixed(2).replace('.', ',')})</span>
                  </div>
                </div>

                {/* Correios Shipping & Delivery Calculator */}
                <div className="pt-2">
                  <CorreiosShippingCalculator productPrice={product.price} />
                </div>

                {/* Cor com Paleta Earth & Bone */}
                <div className="space-y-1.5 text-xs">
                  <span className="text-[#634636]">
                    Tonalidade: <strong className="text-[#1d1512] uppercase font-mono">{selectedColor}</strong>
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs border rounded-xs transition-all ${
                          selectedColor === c.name
                            ? 'border-[#1d1512] bg-[#f5f1e8] text-[#1d1512] font-bold shadow-xs ring-1 ring-[#1d1512]'
                            : 'border-[#cfbea9] text-[#634636] hover:border-[#1d1512] bg-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#cfbea9] shadow-2xs inline-block"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tamanho */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[#634636]">Tamanho: <strong className="text-[#1d1512] font-mono">{selectedSize}</strong></span>
                    <button
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-[#1d1512] hover:underline text-[11px] font-mono uppercase flex items-center gap-1"
                    >
                      <Ruler className="w-3 h-3" />
                      Tabela de Medidas
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-9 h-9 text-xs font-mono font-bold border rounded-xs transition-all ${
                          selectedSize === s
                            ? 'border-[#1d1512] bg-[#1d1512] text-[#f5f1e8]'
                            : 'border-[#cfbea9] text-[#1d1512] hover:border-[#1d1512] bg-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantidade */}
                <div className="text-xs text-[#1d1512] pt-1">
                  <span className="font-bold font-mono uppercase text-[11px]">Estoque Disponível</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[#634636]">Quantidade:</span>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="p-1 border border-[#cfbea9] text-xs font-bold font-mono rounded-xs bg-[#fbf9f5] text-[#1d1512] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} unidade{num > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                    <span className="text-[11px] font-mono text-[#8c7b6d]">(Grade exclusiva)</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleBuyNow}
                    className="w-full py-3.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-black text-xs uppercase font-mono tracking-wider rounded-xs transition-colors shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Comprar agora (Sem Login)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#8c7b6d] pb-1">
                    <Zap className="w-3 h-3 text-[#C8570F] shrink-0" />
                    <span>Checkout Rápido &bull; Não precisa criar conta ou senha</span>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="w-full py-3 bg-white hover:bg-[#f5f1e8] text-[#1d1512] border border-[#cfbea9] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                        <span>Adicionado à sacola!</span>
                      </>
                    ) : (
                      <span>Adicionar à sacola</span>
                    )}
                  </button>
                </div>

                {/* Benefícios */}
                <div className="pt-3 border-t border-[#ede5da] space-y-2 text-[11px] text-[#634636]">
                  <div className="flex items-start gap-2">
                    <RotateCcw className="w-4 h-4 text-[#1d1512] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#1d1512]">30 dias para troca grátis.</strong> Política simplificada sem burocracia.
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#1d1512] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#1d1512]">Compra Garantida Mercado Pago.</strong> Proteção total do pagamento até o recebimento.
                    </span>
                  </div>
                </div>

              </div>

              {/* VintaMoc Guarantee & Craftsmanship Box */}
              <div className="border border-[#ede5da] rounded-xs p-4 bg-[#fbf9f5] space-y-2.5 text-xs font-mono">
                <div className="flex items-center justify-between border-b border-[#ede5da] pb-2">
                  <span className="font-bold text-[#1d1512] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1d1512]" />
                    Padrão de Autenticidade VintaMOC
                  </span>
                  <span className="text-[10px] text-[#8c7b6d] uppercase">Montes Claros - MG</span>
                </div>
                
                <div className="space-y-1.5 text-[11px] text-[#634636]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1d1512]" />
                    <span>Algodão Sustentável 260g a 400g pré-encolhido</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1d1512]" />
                    <span>Checkout oficial integrado com Pix 5% OFF e 10x sem juros</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1d1512]" />
                    <span>Rastreio ponta a ponta com etiqueta de envio FULL</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>

      <TacoBottomFooter />
      <CartDrawer />
      <VintaMocWhatsAppFloat />
      <VintaMocRecentSalesToast />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        defaultCategory={product.category}
      />

      {/* Sticky Mobile Bottom Buy Bar (1-Tap Guest Checkout) */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#ede5da] px-[4%] pt-2.5 pb-safe shadow-[0_-4px_20px_rgba(20,18,16,0.08)]">
        <div className="flex items-center justify-between gap-2 w-full">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-sm sm:text-base font-black text-[#141210] font-mono">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-[10px] font-mono font-bold text-[#C8570F]">
                Tam {selectedSize}
              </span>
            </div>
            <span className="block text-[10px] font-mono text-[#634636] truncate">
              Pix 5% OFF &bull; Sem Login
            </span>
          </div>

          <button
            onClick={handleBuyNow}
            className="px-4 sm:px-5 py-3 bg-[#C8570F] hover:bg-[#a6450a] text-white font-black text-[11px] sm:text-xs uppercase font-mono tracking-wider rounded-xs shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Comprar Agora</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
