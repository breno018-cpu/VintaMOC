'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  X,
  Plus,
  Edit3,
  Upload,
  Trash2,
  Star,
  Check,
  Image as ImageIcon,
  Palette,
  Ruler,
  Tag,
  ListChecks,
  Loader2,
  Link2,
  Sparkles,
  Flame
} from 'lucide-react';
import { Product } from '@/types';

const ALL_SIZES: Product['sizes'][number][] = ['PP', 'P', 'M', 'G', 'GG', 'XG'];

interface ProductEditorModalProps {
  mode: 'create' | 'edit';
  initialProduct?: Product | null;
  onClose: () => void;
  onSave: (productData: Omit<Product, 'id' | 'rating' | 'reviewsCount'> & { id?: string }) => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function ProductEditorModal({
  mode,
  initialProduct,
  onClose,
  onSave
}: ProductEditorModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(initialProduct?.name || '');
  const [slug, setSlug] = useState(initialProduct?.slug || '');
  const [slugTouched, setSlugTouched] = useState(mode === 'edit');
  const [sku, setSku] = useState(initialProduct?.sku || '');
  const [category, setCategory] = useState<Product['category']>(
    initialProduct?.category || 'camisetas'
  );
  const [price, setPrice] = useState<number>(initialProduct?.price ?? 129.9);
  const [originalPrice, setOriginalPrice] = useState<number>(
    initialProduct?.originalPrice ?? 169.9
  );
  const [stockQuantity, setStockQuantity] = useState<number>(
    initialProduct?.stockQuantity ?? 30
  );
  const [material, setMaterial] = useState(
    initialProduct?.material || '100% Algodão Heavyweight 260g/m²'
  );
  const [description, setDescription] = useState(
    initialProduct?.description || ''
  );
  const [mercadoLivreUrl, setMercadoLivreUrl] = useState(
    initialProduct?.mercadoLivreUrl || ''
  );

  // Flags / Selos
  const [inStock, setInStock] = useState<boolean>(initialProduct?.inStock ?? true);
  const [isNew, setIsNew] = useState<boolean>(initialProduct?.isNew ?? (mode === 'create'));
  const [isBestSeller, setIsBestSeller] = useState<boolean>(
    initialProduct?.isBestSeller ?? false
  );

  // Imagens (galeria completa)
  const [images, setImages] = useState<string[]>(
    initialProduct?.images?.length ? [...initialProduct.images] : []
  );
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Tamanhos
  const [sizes, setSizes] = useState<Product['sizes']>(
    initialProduct?.sizes?.length ? [...initialProduct.sizes] : ['P', 'M', 'G', 'GG']
  );

  // Cores
  const [colors, setColors] = useState<{ name: string; hex: string }[]>(
    initialProduct?.colors?.length
      ? [...initialProduct.colors]
      : [{ name: 'Preto Carvão', hex: '#141210' }]
  );
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#C8570F');

  // Detalhes / Tópicos
  const [details, setDetails] = useState<string[]>(
    initialProduct?.details?.length
      ? [...initialProduct.details]
      : [
          'Modelagem Streetwear Oversized Exclusiva',
          'Gola ribana canelada de alta gramatura',
          'Costura reforçada ombro a ombro'
        ]
  );
  const [newDetailText, setNewDetailText] = useState('');

  // Abas internas do editor para organização limpa
  const [editorSection, setEditorSection] = useState<'geral' | 'midia' | 'variantes' | 'detalhes'>('geral');

  const discountPercent =
    originalPrice > price && originalPrice > 0
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadError(null);
    const uploadedUrls: string[] = [];

    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: fd
        });
        const data = await res.json();
        if (data.success && data.url) {
          uploadedUrls.push(data.url);
        } else {
          setUploadError(data.error || 'Erro ao enviar imagem.');
        }
      }
      if (uploadedUrls.length > 0) {
        setImages((prev) => [...prev, ...uploadedUrls]);
      }
    } catch {
      setUploadError('Falha de comunicação ao enviar imagem.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = newImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setNewImageUrl('');
  };

  const handleSetCoverImage = (idx: number) => {
    if (idx === 0) return;
    setImages((prev) => {
      const next = [...prev];
      const [chosen] = next.splice(idx, 1);
      return [chosen, ...next];
    });
  };

  const handleRemoveImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const toggleSize = (sz: Product['sizes'][number]) => {
    setSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const handleAddColor = () => {
    const trimmed = newColorName.trim();
    if (!trimmed) return;
    setColors((prev) => [...prev, { name: trimmed, hex: newColorHex }]);
    setNewColorName('');
  };

  const handleRemoveColor = (idx: number) => {
    setColors((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddDetail = () => {
    const trimmed = newDetailText.trim();
    if (!trimmed) return;
    setDetails((prev) => [...prev, trimmed]);
    setNewDetailText('');
  };

  const handleRemoveDetail = (idx: number) => {
    setDetails((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalImages =
      images.length > 0
        ? images
        : ['/images/products/camiseta-acid-wash-1.png'];

    const finalSizes: Product['sizes'] = sizes.length > 0 ? sizes : ['M', 'G'];
    const finalColors =
      colors.length > 0 ? colors : [{ name: 'Preto Carvão', hex: '#141210' }];

    onSave({
      id: initialProduct?.id,
      slug: slug.trim() || `${slugify(name)}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      sku: sku.trim() || `VM-${Date.now().toString().slice(-4)}`,
      category,
      price: Number(price),
      originalPrice: originalPrice > price ? Number(originalPrice) : undefined,
      images: finalImages,
      sizes: finalSizes,
      colors: finalColors,
      description:
        description.trim() ||
        `${name.trim()} — Peça autoral exclusiva do ateliê VintaMOC confeccionada em ${material}.`,
      details: details.length > 0 ? details : ['Produção Autoral VintaMOC'],
      material: material.trim() || '100% Algodão Heavyweight',
      inStock: inStock && stockQuantity > 0,
      stockQuantity: Number(stockQuantity),
      isNew,
      isBestSeller,
      mercadoLivreUrl: mercadoLivreUrl.trim() || undefined
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-3xl bg-[#1C1A18] border border-[#2D2A26] rounded-xs shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-[#2D2A26] bg-[#141210]">
          <div className="flex items-center gap-2.5">
            {mode === 'create' ? (
              <Plus className="w-4 h-4 text-[#C8570F]" />
            ) : (
              <Edit3 className="w-4 h-4 text-[#C8570F]" />
            )}
            <div>
              <h3 className="text-sm font-bold text-[#EDE6DA] font-mono uppercase tracking-wide">
                {mode === 'create'
                  ? 'Cadastrar Novo Anúncio'
                  : `Editar Anúncio: ${initialProduct?.name}`}
              </h3>
              <p className="text-[11px] text-[#A89F82] font-mono">
                Gerencie fotos, preço, estoque, tamanhos, cores, selos e descrição completa.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#B5AA9C] hover:text-[#EDE6DA] p-1.5 rounded-xs hover:bg-[#2D2A26] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-[#2D2A26] bg-[#181614] px-5 gap-5 text-[11px] font-mono font-bold uppercase overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setEditorSection('geral')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
              editorSection === 'geral'
                ? 'border-[#C8570F] text-[#C8570F]'
                : 'border-transparent text-[#B5AA9C] hover:text-[#EDE6DA]'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>1. Dados & Preço</span>
          </button>

          <button
            type="button"
            onClick={() => setEditorSection('midia')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
              editorSection === 'midia'
                ? 'border-[#C8570F] text-[#C8570F]'
                : 'border-transparent text-[#B5AA9C] hover:text-[#EDE6DA]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>2. Galeria ({images.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setEditorSection('variantes')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
              editorSection === 'variantes'
                ? 'border-[#C8570F] text-[#C8570F]'
                : 'border-transparent text-[#B5AA9C] hover:text-[#EDE6DA]'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>3. Tamanhos & Cores</span>
          </button>

          <button
            type="button"
            onClick={() => setEditorSection('detalhes')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
              editorSection === 'detalhes'
                ? 'border-[#C8570F] text-[#C8570F]'
                : 'border-transparent text-[#B5AA9C] hover:text-[#EDE6DA]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>4. Descrição & Selos</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          
          {/* SECTION 1: GERAL & PREÇO */}
          {editorSection === 'geral' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Título do Anúncio *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Camiseta Heavyweight Acid Wash Mocha"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">Código / SKU</label>
                  <input
                    type="text"
                    placeholder="Ex: VM-101"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">Categoria *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Product['category'])}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  >
                    <option value="camisetas">Camisetas</option>
                    <option value="moletons">Moletons</option>
                    <option value="calcas">Calças</option>
                    <option value="jaquetas">Jaquetas</option>
                    <option value="acessorios">Acessórios</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">URL / Slug</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugify(e.target.value));
                    }}
                    placeholder="camiseta-acid-wash"
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#A89F82] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">
                    Preço de Venda (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] font-bold p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase flex items-center justify-between">
                    <span>Preço Original (De:)</span>
                    {discountPercent > 0 && (
                      <span className="text-emerald-400 font-bold">-{discountPercent}% OFF</span>
                    )}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(Number(e.target.value))}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">
                    Qtd. em Estoque *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(Number(e.target.value))}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#C8570F]" />
                  <span>Link do Anúncio no Mercado Livre (Opcional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://produto.mercadolivre.com.br/MLB-..."
                  value={mercadoLivreUrl}
                  onChange={(e) => setMercadoLivreUrl(e.target.value)}
                  className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                />
              </div>
            </div>
          )}

          {/* SECTION 2: GALERIA DE FOTOS (UPLOAD REAL + URL) */}
          {editorSection === 'midia' && (
            <div className="space-y-4">
              {/* Upload Real Box */}
              <div className="p-4 bg-[#141210] border border-dashed border-[#C8570F]/60 rounded-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="space-y-1 text-center sm:text-left">
                  <p className="font-mono font-bold text-[#EDE6DA] uppercase text-xs">
                    Enviar Fotos do Computador ou Celular
                  </p>
                  <p className="text-[11px] text-[#A89F82]">
                    Suporta JPG, PNG, WEBP ou AVIF (até 8MB por foto). Você pode selecionar várias de uma vez.
                  </p>
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleUploadFiles}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-mono font-bold text-xs uppercase rounded-xs flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {isUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    <span>{isUploading ? 'Enviando...' : 'Escolher Fotos'}</span>
                  </button>
                </div>
              </div>

              {uploadError && (
                <div className="p-2.5 bg-red-950/60 border border-red-800 text-red-300 text-xs font-mono rounded-xs">
                  {uploadError}
                </div>
              )}

              {/* Adicionar via URL */}
              <div className="space-y-1.5">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Ou adicionar foto por Link / URL externa
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://... ou /images/products/..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F] font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="px-4 py-2.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-mono font-bold uppercase rounded-xs transition-colors cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>
              </div>

              {/* Grade de Fotos */}
              {images.length === 0 ? (
                <div className="p-8 bg-[#141210] border border-[#2D2A26] rounded-xs text-center text-[#A89F82] font-mono">
                  Nenhuma foto adicionada ainda. Faça upload ou cole um link acima.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {images.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className={`relative bg-[#141210] border rounded-xs overflow-hidden group ${
                        idx === 0 ? 'border-[#C8570F]' : 'border-[#2D2A26]'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full bg-[#1C1A18]">
                        <Image
                          src={imgUrl}
                          alt={`Foto ${idx + 1}`}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#C8570F] text-white text-[9px] font-mono font-bold uppercase rounded-2xs">
                          Capa
                        </span>
                      )}
                      <div className="p-1.5 flex items-center justify-between gap-1 bg-[#141210] border-t border-[#2D2A26]">
                        {idx !== 0 ? (
                          <button
                            type="button"
                            onClick={() => handleSetCoverImage(idx)}
                            className="text-[10px] font-mono text-[#A89F82] hover:text-[#C8570F] flex items-center gap-1 cursor-pointer"
                            title="Definir como foto principal"
                          >
                            <Star className="w-3 h-3" />
                            <span>Capa</span>
                          </button>
                        ) : (
                          <span className="text-[10px] font-mono text-emerald-400">Principal</span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="text-[#B5AA9C] hover:text-red-400 p-1 cursor-pointer"
                          title="Remover foto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SECTION 3: TAMANHOS & CORES */}
          {editorSection === 'variantes' && (
            <div className="space-y-6">
              {/* Tamanhos */}
              <div className="space-y-2.5">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#C8570F]" />
                  <span>Grade de Tamanhos Disponíveis</span>
                </label>
                <div className="flex flex-wrap gap-2 font-mono">
                  {ALL_SIZES.map((sz) => {
                    const active = sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`px-4 py-2 rounded-xs border font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#C8570F] border-[#C8570F] text-white'
                            : 'bg-[#141210] border-[#2D2A26] text-[#B5AA9C] hover:border-[#A89F82]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        <span>{sz}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cores */}
              <div className="space-y-3 pt-2 border-t border-[#2D2A26]">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-[#C8570F]" />
                  <span>Cores / Variantes da Peça</span>
                </label>

                <div className="flex flex-wrap gap-2">
                  {colors.map((c, idx) => (
                    <div
                      key={`${c.name}-${idx}`}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#141210] border border-[#2D2A26] rounded-full font-mono text-xs"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[#EDE6DA]">{c.name}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveColor(idx)}
                        className="text-[#B5AA9C] hover:text-red-400 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1 font-mono">
                  <div className="flex items-center gap-2 bg-[#141210] border border-[#2D2A26] px-2.5 rounded-xs">
                    <input
                      type="color"
                      value={newColorHex}
                      onChange={(e) => setNewColorHex(e.target.value)}
                      className="w-6 h-6 bg-transparent border-0 cursor-pointer"
                    />
                    <span className="text-[11px] text-[#A89F82]">{newColorHex}</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Nome da cor (Ex: Off-White, Musgo, Acid Wash)"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    className="flex-1 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                  <button
                    type="button"
                    onClick={handleAddColor}
                    className="px-4 py-2.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-bold uppercase rounded-xs transition-colors cursor-pointer"
                  >
                    + Cor
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: DESCRIÇÃO, DETALHES & SELOS */}
          {editorSection === 'detalhes' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Composição / Gramatura do Tecido
                </label>
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder="Ex: 100% Algodão Heavyweight 260g/m²"
                  className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Descrição Comercial Completa
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Conte sobre o caimento, lavagem, inspiração e diferenciais da peça..."
                  className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                />
              </div>

              {/* Tópicos / Especificações */}
              <div className="space-y-2">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Destaques Técnicos (Lista em Tópicos)
                </label>
                <div className="space-y-1.5">
                  {details.map((det, idx) => (
                    <div
                      key={`${det}-${idx}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 bg-[#141210] border border-[#2D2A26] rounded-xs text-[#EDE6DA]"
                    >
                      <span>&bull; {det}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDetail(idx)}
                        className="text-[#B5AA9C] hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 font-mono">
                  <input
                    type="text"
                    placeholder="Ex: Estampa em silk screen toque zero"
                    value={newDetailText}
                    onChange={(e) => setNewDetailText(e.target.value)}
                    className="flex-1 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                  <button
                    type="button"
                    onClick={handleAddDetail}
                    className="px-4 py-2.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-bold uppercase rounded-xs cursor-pointer"
                  >
                    + Tópico
                  </button>
                </div>
              </div>

              {/* Visibilidade & Selos */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#2D2A26] font-mono">
                <label className="flex items-center gap-2.5 p-3 bg-[#141210] border border-[#2D2A26] rounded-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                    className="accent-[#C8570F] w-4 h-4"
                  />
                  <div>
                    <span className="text-[#EDE6DA] font-bold block">Anúncio Ativo</span>
                    <span className="text-[10px] text-[#A89F82]">Visível para venda</span>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 p-3 bg-[#141210] border border-[#2D2A26] rounded-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isNew}
                    onChange={(e) => setIsNew(e.target.checked)}
                    className="accent-[#C8570F] w-4 h-4"
                  />
                  <div>
                    <span className="text-[#EDE6DA] font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#C8570F]" />
                      Lançamento
                    </span>
                    <span className="text-[10px] text-[#A89F82]">Selo Drop Novo</span>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 p-3 bg-[#141210] border border-[#2D2A26] rounded-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="accent-[#C8570F] w-4 h-4"
                  />
                  <div>
                    <span className="text-[#EDE6DA] font-bold flex items-center gap-1">
                      <Flame className="w-3 h-3 text-[#C8570F]" />
                      Destaque
                    </span>
                    <span className="text-[10px] text-[#A89F82]">Mais Vendido</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex items-center justify-between gap-2.5 pt-4 border-t border-[#2D2A26] font-mono">
            <div className="text-[10px] text-[#A89F82] hidden sm:block">
              {images.length} foto(s) &bull; {sizes.length} tamanho(s) &bull; {colors.length} cor(es)
            </div>
            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-[#141210] hover:bg-[#2D2A26] text-[#B5AA9C] rounded-xs transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
              >
                {mode === 'create' ? 'Publicar Anúncio na Loja' : 'Salvar Alterações'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
