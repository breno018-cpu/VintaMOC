'use client';

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  Download,
  Truck,
  Megaphone,
  Store,
  FileSpreadsheet,
  FileJson
} from 'lucide-react';
import { StoreSettings, Product, Order } from '@/types';

interface AdminSettingsSectionProps {
  settings: StoreSettings;
  products: Product[];
  orders: Order[];
  onSaveSettings: (updated: Partial<StoreSettings>) => void;
  onNotify: (msg: string) => void;
}

export default function AdminSettingsSection({
  settings,
  products,
  orders,
  onSaveSettings,
  onNotify
}: AdminSettingsSectionProps) {
  const [form, setForm] = useState<StoreSettings>(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(form);
    onNotify('Configurações gerais da loja salvas com sucesso!');
  };

  const exportCatalogCsv = () => {
    const header = 'ID,SKU,Nome,Categoria,Preco,Estoque,Status\n';
    const rows = products
      .map(
        (p) =>
          `"${p.id}","${p.sku || ''}","${p.name.replace(/"/g, '""')}","${p.category}",${p.price.toFixed(2)},${p.stockQuantity},"${p.inStock ? 'Ativo' : 'Pausado'}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vintamoc-catalogo-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Catálogo exportado em CSV!');
  };

  const exportOrdersCsv = () => {
    const header = 'Pedido,Data,Cliente,Email,Total,Metodo,Status,Rastreio\n';
    const rows = orders
      .map(
        (o) =>
          `"${o.id}","${o.createdAt}","${o.customerName}","${o.customerEmail}",${o.total.toFixed(2)},"${o.paymentMethod}","${o.status}","${o.trackingCode || ''}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vintamoc-pedidos-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Relatório de pedidos exportado em CSV!');
  };

  const exportFullBackupJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      storeSettings: form,
      products,
      orders
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vintamoc-backup-completo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup completo em JSON baixado!');
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs flex items-center gap-3">
        <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-[#EDE6DA] uppercase">
            Configurações Gerais da Loja & Backup
          </h3>
          <p className="text-xs text-[#B5AA9C] font-sans">
            Centralize identidade da marca, regras de frete grátis, barra de avisos e exportação de dados.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Identidade */}
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
          <h4 className="text-xs font-bold uppercase text-[#A89F82] flex items-center gap-2 border-b border-[#2D2A26] pb-2.5">
            <Store className="w-4 h-4 text-[#C8570F]" />
            <span>Identidade & Canais de Atendimento</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">Nome da Loja</label>
              <input
                type="text"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">Slogan / Subtítulo</label>
              <input
                type="text"
                value={form.slogan}
                onChange={(e) => setForm({ ...form, slogan: e.target.value })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">E-mail de Suporte</label>
              <input
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">WhatsApp Oficial (com DDI 55)</label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
          </div>
        </div>

        {/* Logística & Desconto Pix */}
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
          <h4 className="text-xs font-bold uppercase text-[#A89F82] flex items-center gap-2 border-b border-[#2D2A26] pb-2.5">
            <Truck className="w-4 h-4 text-[#C8570F]" />
            <span>Regras de Frete & Pagamento</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">Frete Grátis Acima de (R$)</label>
              <input
                type="number"
                value={form.freeShippingThreshold}
                onChange={(e) => setForm({ ...form, freeShippingThreshold: Number(e.target.value) })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">CEP de Origem (Correios)</label>
              <input
                type="text"
                value={form.originCep}
                onChange={(e) => setForm({ ...form, originCep: e.target.value })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#A89F82] uppercase block">Desconto Pix / Cripto (%)</label>
              <input
                type="number"
                min="0"
                max="30"
                value={form.pixDiscountPercent}
                onChange={(e) => setForm({ ...form, pixDiscountPercent: Number(e.target.value) })}
                className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
              />
            </div>
          </div>
        </div>

        {/* Barra de Avisos */}
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#2D2A26] pb-2.5">
            <h4 className="text-xs font-bold uppercase text-[#A89F82] flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#C8570F]" />
              <span>Faixa de Avisos no Topo da Loja</span>
            </h4>
            <label className="flex items-center gap-2 cursor-pointer text-[11px] text-[#EDE6DA]">
              <input
                type="checkbox"
                checked={form.announcementEnabled}
                onChange={(e) => setForm({ ...form, announcementEnabled: e.target.checked })}
                className="accent-[#C8570F]"
              />
              <span>Exibir no site</span>
            </label>
          </div>
          <input
            type="text"
            value={form.announcementText}
            onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
            className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase rounded-xs flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Configurações</span>
          </button>
        </div>
      </form>

      {/* Exportação & Backup */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
        <h4 className="text-xs font-bold uppercase text-[#A89F82] flex items-center gap-2 border-b border-[#2D2A26] pb-2.5">
          <Download className="w-4 h-4 text-[#C8570F]" />
          <span>Exportação de Relatórios & Backup</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <button
            type="button"
            onClick={exportCatalogCsv}
            className="p-3.5 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Exportar Catálogo (CSV)</span>
          </button>
          <button
            type="button"
            onClick={exportOrdersCsv}
            className="p-3.5 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-sky-400" />
            <span>Exportar Pedidos (CSV)</span>
          </button>
          <button
            type="button"
            onClick={exportFullBackupJson}
            className="p-3.5 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileJson className="w-4 h-4 text-[#C8570F]" />
            <span>Backup Completo (JSON)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
