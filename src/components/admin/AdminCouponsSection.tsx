'use client';

import React, { useState } from 'react';
import { Tag, Plus, Trash2, CheckCircle, Power } from 'lucide-react';
import { Coupon } from '@/types';

interface AdminCouponsSectionProps {
  coupons: Coupon[];
  onAddCoupon: (coupon: Omit<Coupon, 'id' | 'usageCount' | 'createdAt'>) => void;
  onToggleCoupon: (id: string) => void;
  onDeleteCoupon: (id: string) => void;
  onNotify: (msg: string) => void;
}

export default function AdminCouponsSection({
  coupons,
  onAddCoupon,
  onToggleCoupon,
  onDeleteCoupon,
  onNotify
}: AdminCouponsSectionProps) {
  const [code, setCode] = useState('');
  const [type, setType] = useState<'percent' | 'fixed'>('percent');
  const [value, setValue] = useState<number>(15);
  const [minOrderValue, setMinOrderValue] = useState<number>(150);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    onAddCoupon({
      code: code.trim().toUpperCase(),
      type,
      value: Number(value),
      minOrderValue: Number(minOrderValue),
      active: true,
      description: description.trim() || `Cupom ${code.trim().toUpperCase()}`
    });
    setCode('');
    setDescription('');
    onNotify(`Cupom "${code.trim().toUpperCase()}" criado e ativado!`);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs flex items-center gap-3">
        <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
          <Tag className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-[#EDE6DA] uppercase">
            Cupons Promocionais & Campanhas ({coupons.length})
          </h3>
          <p className="text-xs text-[#B5AA9C] font-sans">
            Crie códigos de desconto percentual ou valor fixo com regra de pedido mínimo.
          </p>
        </div>
      </div>

      {/* Create Coupon Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4 text-xs"
      >
        <h4 className="text-xs font-bold uppercase text-[#A89F82] flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-[#C8570F]" />
          <span>Criar Novo Cupom</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] text-[#A89F82] uppercase block">Código do Cupom *</label>
            <input
              type="text"
              required
              placeholder="EX: VINTA15"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/\s+/g, ''))}
              className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] font-bold p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-[#A89F82] uppercase block">Tipo de Desconto</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'percent' | 'fixed')}
              className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
            >
              <option value="percent">Percentual (% OFF)</option>
              <option value="fixed">Valor Fixo (R$ OFF)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-[#A89F82] uppercase block">
              Valor ({type === 'percent' ? '%' : 'R$'}) *
            </label>
            <input
              type="number"
              required
              min="1"
              max={type === 'percent' ? 90 : 1000}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-[#A89F82] uppercase block">Pedido Mínimo (R$)</label>
            <input
              type="number"
              min="0"
              value={minOrderValue}
              onChange={(e) => setMinOrderValue(Number(e.target.value))}
              className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Descrição interna da campanha (ex: Drop de Inverno Instagram)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="flex-1 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F] font-sans"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase rounded-xs transition-colors cursor-pointer"
          >
            Criar Cupom
          </button>
        </div>
      </form>

      {/* Active Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {coupons.map((cp) => (
          <div
            key={cp.id}
            className={`p-4 bg-[#1C1A18] border rounded-xs flex items-center justify-between gap-3 ${
              cp.active ? 'border-[#C8570F]/50' : 'border-[#2D2A26] opacity-60'
            }`}
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-[#EDE6DA] bg-[#141210] px-2.5 py-0.5 border border-[#2D2A26] rounded-2xs">
                  {cp.code}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-[#C8570F]/20 text-[#C8570F] rounded-full">
                  {cp.type === 'percent' ? `${cp.value}% OFF` : `R$ ${cp.value.toFixed(2).replace('.', ',')} OFF`}
                </span>
                {cp.active && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <p className="text-[11px] text-[#B5AA9C] font-sans truncate">{cp.description}</p>
              <p className="text-[10px] text-[#A89F82]">
                Mín: R$ {cp.minOrderValue.toFixed(2).replace('.', ',')} &bull; {cp.usageCount} uso(s)
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onToggleCoupon(cp.id);
                  onNotify(`Cupom "${cp.code}" ${cp.active ? 'pausado' : 'ativado'}.`);
                }}
                className={`p-2 rounded-2xs border transition-colors cursor-pointer ${
                  cp.active
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300 hover:bg-emerald-900'
                    : 'bg-[#141210] border-[#2D2A26] text-[#B5AA9C] hover:text-[#EDE6DA]'
                }`}
                title={cp.active ? 'Pausar cupom' : 'Ativar cupom'}
              >
                <Power className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteCoupon(cp.id);
                  onNotify(`Cupom "${cp.code}" excluído.`);
                }}
                className="p-2 bg-[#141210] hover:bg-red-600 border border-[#2D2A26] text-[#B5AA9C] hover:text-white rounded-2xs transition-colors cursor-pointer"
                title="Excluir cupom"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
