'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Truck,
  CheckCircle2,
  Package,
  MapPin,
  Clock,
  Zap,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Check
} from 'lucide-react';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';
import { TrackingResult } from '@/services/correiosService';

export default function RastreioPage() {
  const [trackingInput, setTrackingInput] = useState('');
  const [searchedCode, setSearchedCode] = useState<string>('VMC-8491');
  const [trackingData, setTrackingData] = useState<TrackingResult | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchTracking = async (code: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/correios/rastreio?codigo=${encodeURIComponent(code)}`);
      const data = await res.json();
      if (data.success && data.tracking) {
        setTrackingData(data.tracking);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTracking(searchedCode);
  }, [searchedCode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      const code = trackingInput.trim().toUpperCase();
      setSearchedCode(code);
      fetchTracking(code);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1d1512] flex flex-col justify-between font-sans">
      <VintaMocHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Breadcrumb */}
        <div className="text-[11px] font-mono text-[#8c7b6d] flex items-center gap-1.5 uppercase">
          <Link href="/" className="hover:text-[#1d1512] font-bold text-[#1d1512]">VintaMOC</Link>
          <span>/</span>
          <strong className="text-[#1d1512]">Rastreamento Correios & Logística Oficial</strong>
        </div>

        {/* Search Tracker Card */}
        <div className="bg-white p-6 sm:p-10 border border-[#ede5da] rounded-2xl shadow-sm space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00416b] text-[#ffe600] text-[10px] font-mono font-bold uppercase rounded-md shadow-2xs">
            <Truck className="w-3.5 h-3.5" />
            <span>Rastreamento Integrado Correios Brasil (SEDEX &bull; PAC)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-[#1d1512] uppercase tracking-tight font-sans">
            RASTREIE SUA ENCOMENDA
          </h1>
          <p className="text-xs sm:text-sm text-[#634636] leading-relaxed max-w-2xl font-sans">
            Insira o código de rastreamento dos Correios (ex: <strong className="font-mono text-[#1d1512]">SL123456789BR</strong>) ou o número do pedido VintaMOC (ex: <strong className="font-mono text-[#1d1512]">VMC-8491</strong>) para visualizar a linha do tempo atualizada.
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg pt-2">
            <input
              type="text"
              placeholder="Ex: SL123456789BR ou VMC-8491..."
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              className="flex-1 p-3 bg-[#fbf9f5] border border-[#cfbea9] rounded-xl text-xs font-mono uppercase focus:outline-none focus:border-[#1d1512] text-[#1d1512]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold uppercase rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>Rastrear</span>
            </button>
          </form>
        </div>

        {/* Tracking Timeline Result */}
        {trackingData && (
          <div className="bg-white border border-[#ede5da] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="flex flex-wrap items-center justify-between border-b border-[#ede5da] pb-4 gap-3">
              <div>
                <span className="text-[10px] font-mono text-[#8c7b6d] uppercase block">Código Identificador:</span>
                <strong className="text-xl font-black font-mono text-[#1d1512]">{trackingData.trackingCode}</strong>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-white bg-[#00416b] px-3 py-1 rounded-md shadow-2xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ffe600]" />
                  <span>{trackingData.carrier} &bull; {trackingData.service}</span>
                </span>
              </div>
            </div>

            {/* Quick Status Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs font-mono">
              <div>
                <span className="text-[10px] text-neutral-400 block uppercase">Origem</span>
                <strong className="text-neutral-900">{trackingData.origin}</strong>
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 block uppercase">Previsão</span>
                <strong className="text-emerald-700">{trackingData.estimatedDelivery}</strong>
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 block uppercase">Status Atual</span>
                <strong className="text-black uppercase">Em Trânsito Seguro</strong>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 border-l-2 border-[#1d1512] space-y-6 pt-2">
              {trackingData.events.map((event, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#1d1512] ring-4 ring-white flex items-center justify-center text-[#f5f1e8]">
                    <Check className="w-2.5 h-2.5 text-[#f5f1e8] stroke-[3]" />
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-xs sm:text-sm font-bold text-[#1d1512]">{event.status}</h4>
                      <span className="text-[11px] font-mono text-[#8c7b6d] whitespace-nowrap">{event.date}</span>
                    </div>
                    <p className="text-xs text-[#634636] mt-0.5 leading-relaxed">{event.detail}</p>
                    <span className="text-[10px] font-mono text-neutral-400 mt-1 block">
                      Local: {event.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#ede5da] flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-[#634636] gap-2">
              <span>Origem: Ateliê VintaMOC &bull; Montes Claros - MG</span>
              <span className="text-[#1d1512] font-bold">Garantia de Entrega e Seguro Postal Incluso</span>
            </div>
          </div>
        )}

      </main>

      <TacoBottomFooter />
      <CartDrawer />
    </div>
  );
}