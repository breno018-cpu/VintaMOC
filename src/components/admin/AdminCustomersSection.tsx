'use client';

import React, { useMemo, useState } from 'react';
import {
  Users,
  Search,
  MessageCircle,
  Download,
  MapPin,
  Mail
} from 'lucide-react';
import { Order } from '@/types';

interface AdminCustomersSectionProps {
  orders: Order[];
}

interface CustomerProfile {
  key: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  city: string;
  state: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}

export default function AdminCustomersSection({ orders }: AdminCustomersSectionProps) {
  const [search, setSearch] = useState('');

  const customers = useMemo(() => {
    const map = new Map<string, CustomerProfile>();
    orders.forEach((o) => {
      const key = (o.customerEmail || o.customerCpf || o.customerName).toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.ordersCount += 1;
        existing.totalSpent += o.total;
        if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
          existing.lastOrderDate = o.createdAt;
        }
      } else {
        map.set(key, {
          key,
          name: o.customerName,
          email: o.customerEmail,
          phone: o.customerPhone,
          cpf: o.customerCpf,
          city: o.shippingAddress?.city || '-',
          state: o.shippingAddress?.state || '-',
          ordersCount: 1,
          totalSpent: o.total,
          lastOrderDate: o.createdAt
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.cpf.includes(search) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleExportCsv = () => {
    const header = 'Nome,Email,Telefone,CPF,Cidade,UF,Pedidos,TotalGasto\n';
    const rows = filtered
      .map(
        (c) =>
          `"${c.name}","${c.email}","${c.phone}","${c.cpf}","${c.city}","${c.state}",${c.ordersCount},${c.totalSpent.toFixed(2)}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vintamoc-clientes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 font-mono">
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#EDE6DA] uppercase">
              Base de Clientes & CRM ({customers.length})
            </h3>
            <p className="text-xs text-[#B5AA9C] font-sans">
              Histórico consolidado de compradores, LTV (Lifetime Value) e contato rápido via WhatsApp.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="px-4 py-2.5 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] text-xs font-bold uppercase rounded-xs flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#C8570F]" />
          <span>Exportar CSV</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#A89F82] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Buscar cliente por nome, e-mail, CPF ou cidade..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1C1A18] border border-[#2D2A26] text-[#EDE6DA] text-xs pl-10 pr-4 py-3 rounded-xs focus:outline-none focus:border-[#C8570F]"
        />
      </div>

      {/* Customer List */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] rounded-xs overflow-x-auto">
        <table className="w-full text-left text-xs text-[#EDE6DA]">
          <thead className="bg-[#141210] uppercase text-[11px] text-[#B5AA9C] border-b border-[#2D2A26]">
            <tr>
              <th className="p-3.5">Cliente</th>
              <th className="p-3.5">Localização</th>
              <th className="p-3.5">Pedidos</th>
              <th className="p-3.5">Total Gasto (LTV)</th>
              <th className="p-3.5 text-right">Contato</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2D2A26]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-[#A89F82]">
                  Nenhum cliente encontrado.
                </td>
              </tr>
            ) : (
              filtered.map((c) => {
                const digits = c.phone.replace(/\D/g, '');
                const waUrl = `https://wa.me/55${digits}?text=${encodeURIComponent(
                  `Olá ${c.name.split(' ')[0]}! Aqui é da equipe VintaMOC.`
                )}`;
                return (
                  <tr key={c.key} className="hover:bg-[#23201D] transition-colors">
                    <td className="p-3.5 space-y-0.5">
                      <p className="font-bold text-[#EDE6DA]">{c.name}</p>
                      <p className="text-[10px] text-[#A89F82] flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {c.email}
                      </p>
                    </td>
                    <td className="p-3.5 text-[#B5AA9C]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C8570F]" />
                        {c.city} / {c.state}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold">{c.ordersCount}</td>
                    <td className="p-3.5 font-bold text-emerald-400">
                      R$ {c.totalSpent.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="p-3.5 text-right">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 text-[10px] font-bold uppercase rounded-2xs transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
