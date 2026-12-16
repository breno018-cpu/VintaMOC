'use client';

import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Package,
  AlertTriangle,
  Plus,
  Coins,
  Tag,
  Database,
  ArrowRight,
  BarChart3,
  CreditCard
} from 'lucide-react';
import { Product, Order, Coupon } from '@/types';

interface AdminOverviewSectionProps {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  onNavigate: (tab: string) => void;
  onQuickRestock: (productId: string, newQty: number) => void;
  onOpenNewProduct: () => void;
}

export default function AdminOverviewSection({
  products,
  orders,
  coupons,
  onNavigate,
  onQuickRestock,
  onOpenNewProduct
}: AdminOverviewSectionProps) {
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const avgTicket = orders.length > 0 ? totalRevenue / orders.length : 0;
  const activeProducts = products.filter((p) => p.inStock && p.stockQuantity > 0).length;
  const lowStockProducts = products.filter((p) => p.stockQuantity <= 5);
  const activeCouponsCount = coupons.filter((c) => c.active).length;

  // Receita por categoria
  const categoryStats: Record<string, { label: string; count: number; value: number }> = {
    camisetas: { label: 'Camisetas', count: 0, value: 0 },
    moletons: { label: 'Moletons', count: 0, value: 0 },
    calcas: { label: 'Calças', count: 0, value: 0 },
    jaquetas: { label: 'Jaquetas', count: 0, value: 0 },
    acessorios: { label: 'Acessórios', count: 0, value: 0 }
  };

  products.forEach((p) => {
    if (categoryStats[p.category]) {
      categoryStats[p.category].count += 1;
      categoryStats[p.category].value += p.price * Math.max(1, p.stockQuantity);
    }
  });

  const maxCatCount = Math.max(1, ...Object.values(categoryStats).map((c) => c.count));

  // Vendas por método de pagamento
  const paymentCounts = {
    pix: orders.filter((o) => o.paymentMethod === 'pix').length,
    crypto: orders.filter((o) => o.paymentMethod === 'crypto').length,
    credit_card: orders.filter((o) => o.paymentMethod === 'credit_card').length,
    outros: orders.filter((o) => !['pix', 'crypto', 'credit_card'].includes(o.paymentMethod)).length
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
        <button
          type="button"
          onClick={onOpenNewProduct}
          className="p-3.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold rounded-xs flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Novo Anúncio
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('coupons')}
          className="p-3.5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#C8570F]" />
            Cupons ({activeCouponsCount})
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#A89F82]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('crypto')}
          className="p-3.5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-[#C8570F]" />
            Pix &rarr; Cripto
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#A89F82]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bling')}
          className="p-3.5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-xs flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#C8570F]" />
            Bling ERP
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-[#A89F82]" />
        </button>
      </div>

      {/* Main Executive KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-1.5">
          <div className="flex items-center justify-between text-[#A89F82] text-[10px] uppercase">
            <span>Receita Acumulada</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-[#EDE6DA]">
            R$ {totalRevenue.toFixed(2).replace('.', ',')}
          </div>
          <p className="text-[10px] text-[#B5AA9C]">
            Ticket médio: R$ {avgTicket.toFixed(2).replace('.', ',')}
          </p>
        </div>

        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-1.5">
          <div className="flex items-center justify-between text-[#A89F82] text-[10px] uppercase">
            <span>Pedidos Registrados</span>
            <ShoppingBag className="w-4 h-4 text-[#C8570F]" />
          </div>
          <div className="text-2xl font-black text-[#EDE6DA]">{orders.length}</div>
          <p className="text-[10px] text-[#B5AA9C]">
            {orders.filter((o) => o.status === 'pago' || o.status === 'enviado' || o.status === 'entregue').length} confirmados / pagos
          </p>
        </div>

        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-1.5">
          <div className="flex items-center justify-between text-[#A89F82] text-[10px] uppercase">
            <span>Anúncios Ativos</span>
            <Package className="w-4 h-4 text-[#EDE6DA]" />
          </div>
          <div className="text-2xl font-black text-[#EDE6DA]">
            {activeProducts}{' '}
            <span className="text-xs text-[#A89F82] font-normal">/ {products.length}</span>
          </div>
          <p className="text-[10px] text-[#B5AA9C]">
            {products.reduce((a, p) => a + p.stockQuantity, 0)} peças totais no estoque
          </p>
        </div>

        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-1.5">
          <div className="flex items-center justify-between text-[#A89F82] text-[10px] uppercase">
            <span>Alertas de Estoque</span>
            <AlertTriangle className={`w-4 h-4 ${lowStockProducts.length > 0 ? 'text-amber-400' : 'text-emerald-400'}`} />
          </div>
          <div className={`text-2xl font-black ${lowStockProducts.length > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {lowStockProducts.length}
          </div>
          <p className="text-[10px] text-[#B5AA9C]">
            Itens com 5 ou menos unidades
          </p>
        </div>
      </div>

      {/* Charts & Breakdown Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Category Distribution */}
        <div className="lg:col-span-7 bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-[#2D2A26] pb-3">
            <h4 className="text-xs font-bold uppercase text-[#EDE6DA] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#C8570F]" />
              <span>Distribuição do Catálogo por Categoria</span>
            </h4>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="text-[10px] text-[#C8570F] hover:underline uppercase cursor-pointer"
            >
              Ver Catálogo &rarr;
            </button>
          </div>

          <div className="space-y-3 text-xs">
            {Object.entries(categoryStats).map(([key, stat]) => {
              const pct = Math.round((stat.count / maxCatCount) * 100);
              return (
                <div key={key} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#EDE6DA] font-bold">{stat.label}</span>
                    <span className="text-[#A89F82]">
                      {stat.count} anúncio(s) &bull; Valor estoque R$ {stat.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#141210] rounded-full overflow-hidden border border-[#2D2A26]">
                    <div
                      className="h-full bg-[#C8570F] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Methods Breakdown */}
        <div className="lg:col-span-5 bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-[#2D2A26] pb-3">
            <h4 className="text-xs font-bold uppercase text-[#EDE6DA] flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#C8570F]" />
              <span>Pedidos por Método de Pagamento</span>
            </h4>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { label: 'Pix Oficial (Auto-Swap Cripto)', count: paymentCounts.pix, color: 'bg-emerald-500' },
              { label: 'Cripto Direto (Web3)', count: paymentCounts.crypto, color: 'bg-[#C8570F]' },
              { label: 'Cartão de Crédito', count: paymentCounts.credit_card, color: 'bg-sky-500' },
              { label: 'Outros / WhatsApp', count: paymentCounts.outros, color: 'bg-[#A89F82]' }
            ].map((m) => {
              const pct = orders.length > 0 ? Math.round((m.count / orders.length) * 100) : 0;
              return (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#EDE6DA]">{m.label}</span>
                    <span className="text-[#A89F82] font-bold">
                      {m.count} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#141210] rounded-full overflow-hidden border border-[#2D2A26]">
                    <div className={`h-full ${m.color} rounded-full`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Operational Lists: Recent Orders + Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono">
        {/* Recent Orders */}
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[#2D2A26] pb-2.5">
            <h4 className="text-xs font-bold uppercase text-[#EDE6DA]">Últimos Pedidos</h4>
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-[10px] text-[#C8570F] hover:underline uppercase cursor-pointer"
            >
              Gerenciar Todos &rarr;
            </button>
          </div>
          <div className="divide-y divide-[#2D2A26] text-xs">
            {orders.slice(0, 4).map((o) => (
              <div key={o.id} className="py-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-[#EDE6DA] truncate">{o.customerName}</p>
                  <p className="text-[10px] text-[#A89F82]">
                    #{o.id} &bull; {o.paymentMethod.toUpperCase()}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-[#C8570F]">R$ {o.total.toFixed(2).replace('.', ',')}</p>
                  <p className="text-[10px] text-[#B5AA9C] uppercase">{o.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Stock Alerts */}
        <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[#2D2A26] pb-2.5">
            <h4 className="text-xs font-bold uppercase text-[#EDE6DA]">Alertas de Reposição</h4>
            <span className="text-[10px] text-[#A89F82]">Estoque &le; 5 un.</span>
          </div>
          {lowStockProducts.length === 0 ? (
            <div className="py-6 text-center text-xs text-emerald-400">
              Todos os anúncios estão com estoque saudável!
            </div>
          ) : (
            <div className="divide-y divide-[#2D2A26] text-xs">
              {lowStockProducts.slice(0, 5).map((p) => (
                <div key={p.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-[#EDE6DA] truncate">{p.name}</p>
                    <p className="text-[10px] text-amber-400">Restam {p.stockQuantity} un.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickRestock(p.id, p.stockQuantity + 20)}
                    className="px-2.5 py-1 bg-[#141210] hover:bg-[#C8570F] border border-[#2D2A26] text-[#EDE6DA] text-[10px] font-bold uppercase rounded-2xs transition-colors cursor-pointer shrink-0"
                  >
                    +20 Repor
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
