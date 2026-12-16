'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  X,
  Star,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Check,
  Ruler,
  ExternalLink
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import SizeGuideModal from './SizeGuideModal';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [cepInput, setCepInput] = useState('');
  const [shippingResult, setShippingResult] = useState<{
    sedex: { price: number; days: string };
    pac: { price: number; days: string };
  } | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0]?.name || 'Padrão');
      setSelectedImgIndex(0);
      setQuantity(1);
      setShippingResult(null);
      setIsAdded(false);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const installmentVal = (product.price / 3).toFixed(2).replace('.', ',');

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 500);
  };

  const handleSimulateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (cepInput.replace(/\D/g, '').length >= 8) {
      setShippingResult({
        pac: { price: product.price >= 199 ? 0 : 19.9, days: '4 a 6 dias úteis' },
        sedex: { price: 29.9, days: '1 a 2 dias úteis' }
      });
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
        <div
          className="relative w-full max-w-4xl bg-white border border-neutral-300 shadow-2xl overflow-hidden my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Gallery Left */}
            <div className="p-6 bg-neutral-100 flex flex-col justify-between">
              <div className="relative aspect-square w-full overflow-hidden bg-neutral-200 border border-neutral-300">
                <Image
                  src={product.images[selectedImgIndex] || product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover object-center"
                  unoptimized
                />

                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-red-600 text-white text-[11px] font-mono font-bold">
                    -{discountPercent}% OFF
                  </span>
                )}

                {product.mercadoLivreSales && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 text-neutral-900 text-[10px] font-mono font-bold border border-neutral-300 shadow-xs flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-neutral-800" />
                    +{product.mercadoLivreSales} vendidos no Mercado Livre
                  </span>
                )}
              </div>

              {/* Thumbnail Strip */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-2 pt-3 overflow-x-auto">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImgIndex(idx)}
                      className={`relative w-16 h-16 overflow-hidden border-2 flex-shrink-0 transition-all ${
                        selectedImgIndex === idx
                          ? 'border-black'
                          : 'border-neutral-300 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt="Thumbnail"
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Right */}
            <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto bg-white">
              <div className="space-y-4">
                
                {/* Category & Rating */}
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase font-mono tracking-widest text-neutral-500 font-bold">
                    VintaMOC &bull; {product.category}
                  </span>

                  <div className="flex items-center gap-1 text-neutral-800">
                    <Star className="w-3.5 h-3.5 fill-black text-black" />
                    <span className="font-bold text-black font-mono text-xs">{product.rating.toFixed(1)}</span>
                    <span className="text-neutral-400 text-[11px]">({product.reviewsCount})</span>
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950 leading-tight">
                  {product.name}
                </h2>

                {/* Pricing Block */}
                <div className="bg-neutral-50 p-4 border border-neutral-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black font-mono text-neutral-950">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-neutral-400 line-through">
                        R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-neutral-600 mt-1 flex items-center gap-2">
                    <span>Em até 3x de <strong className="text-black font-bold">R$ {installmentVal}</strong> sem juros</span>
                    <span className="text-neutral-400">&bull;</span>
                    <span className="font-semibold text-neutral-900">5% OFF no Pix</span>
                  </div>
                </div>

                {/* Color Selector */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Cor: <span className="text-black font-normal">{selectedColor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`flex items-center gap-2 px-3 py-1.5 border text-xs transition-all ${
                          selectedColor === c.name
                            ? 'bg-neutral-900 border-black text-white'
                            : 'bg-white border-neutral-300 text-neutral-700 hover:border-black'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-neutral-400"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-700 font-bold uppercase tracking-wider">
                      Tamanho: <span className="text-black font-mono font-bold">{selectedSize}</span>
                    </span>
                    <button
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-neutral-900 hover:underline text-xs flex items-center gap-1 font-medium transition-colors"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Tabela de Medidas</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`h-11 flex-1 text-sm font-bold font-mono transition-all border ${
                          selectedSize === s
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity and Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex items-center bg-white border border-neutral-300 p-0.5">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 hover:bg-neutral-100 text-neutral-700 font-bold transition-colors"
                    >
                      -
                    </button>
                    <span className="w-9 text-center font-mono font-bold text-sm text-neutral-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-9 h-9 hover:bg-neutral-100 text-neutral-700 font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`flex-1 py-3.5 px-6 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all ${
                      isAdded
                        ? 'bg-neutral-800 text-white'
                        : 'bg-black hover:bg-neutral-800 text-white active:scale-99'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Adicionado à Sacola</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Adicionar &bull; R$ {(product.price * quantity).toFixed(2).replace('.', ',')}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Shipping simulator */}
                <div className="pt-3 border-t border-neutral-200 space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-600">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Truck className="w-3.5 h-3.5 text-neutral-800" />
                      Calcular Frete e Prazo:
                    </span>
                  </div>

                  <form onSubmit={handleSimulateShipping} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Digite seu CEP (ex: 01310-100)"
                      value={cepInput}
                      onChange={(e) => setCepInput(e.target.value)}
                      maxLength={9}
                      className="bg-neutral-50 border border-neutral-300 text-xs text-neutral-900 px-3 py-2 focus:outline-none focus:border-black flex-1"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Calcular
                    </button>
                  </form>

                  {shippingResult && (
                    <div className="bg-neutral-50 p-3 border border-neutral-200 space-y-1.5 text-xs">
                      <div className="flex justify-between items-center text-neutral-800">
                        <span>Padrão PAC ({shippingResult.pac.days}):</span>
                        <strong className="text-black font-mono">
                          {shippingResult.pac.price === 0 ? 'GRÁTIS' : `R$ ${shippingResult.pac.price.toFixed(2).replace('.', ',')}`}
                        </strong>
                      </div>
                      <div className="flex justify-between items-center text-neutral-800">
                        <span>Sedex Expresso ({shippingResult.sedex.days}):</span>
                        <strong className="text-black font-mono">R$ {shippingResult.sedex.price.toFixed(2).replace('.', ',')}</strong>
                      </div>
                    </div>
                  )}
                </div>

                {/* Description & Technical details */}
                <div className="pt-3 border-t border-neutral-200 space-y-2 text-xs">
                  <p className="text-neutral-600 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-1 text-neutral-500 pt-1">
                    {product.details.map((det, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-black rounded-full" />
                        <span>{det}</span>
                      </li>
                    ))}
                    <li className="flex items-center gap-1.5 text-neutral-900 font-medium">
                      <span className="w-1 h-1 bg-black rounded-full" />
                      <span>Composição: {product.material}</span>
                    </li>
                  </ul>
                </div>

                {/* Direct Mercado Livre button */}
                {product.mercadoLivreUrl && (
                  <div className="pt-2">
                    <a
                      href={product.mercadoLivreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 bg-white border border-neutral-300 hover:border-black text-neutral-800 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Ver anúncio correspondente no Mercado Livre</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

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
