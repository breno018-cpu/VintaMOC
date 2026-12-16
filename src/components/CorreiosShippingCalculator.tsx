'use client';

import React, { useState } from 'react';
import { Truck, Search, Check, AlertCircle, Loader2, MapPin } from 'lucide-react';
import { CorreiosShippingOption, CepAddressInfo } from '@/services/correiosService';

interface CorreiosShippingCalculatorProps {
  productPrice?: number;
  weightKg?: number;
  compact?: boolean;
  onSelectOption?: (option: CorreiosShippingOption) => void;
}

export default function CorreiosShippingCalculator({
  productPrice = 119.90,
  weightKg = 0.6,
  compact = false,
  onSelectOption
}: CorreiosShippingCalculatorProps) {
  const [cepInput, setCepInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [options, setOptions] = useState<CorreiosShippingOption[] | null>(null);
  const [address, setAddress] = useState<CepAddressInfo | null>(null);
  const [selectedService, setSelectedService] = useState<'sedex' | 'pac' | 'express_local'>('sedex');

  const formatCep = (value: string) => {
    const raw = value.replace(/\D/g, '').slice(0, 8);
    if (raw.length <= 5) return raw;
    return `${raw.slice(0, 5)}-${raw.slice(5)}`;
  };

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCep(e.target.value);
    setCepInput(formatted);
    if (error) setError(null);
  };

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawCep = cepInput.replace(/\D/g, '');

    if (rawCep.length !== 8) {
      setError('Digite um CEP válido com 8 números.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/correios/calcular-frete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cepDestino: rawCep,
          valorTotal: productPrice,
          pesoKg: weightKg
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Não foi possível calcular o frete dos Correios.');
      } else {
        setOptions(data.options);
        setAddress(data.address || null);
        if (data.options?.length > 0) {
          const defaultOpt = data.options[0];
          setSelectedService(defaultOpt.serviceId);
          if (onSelectOption) onSelectOption(defaultOpt);
        }
      }
    } catch (err) {
      setError('Erro de conexão ao consultar os Correios.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (opt: CorreiosShippingOption) => {
    setSelectedService(opt.serviceId);
    if (onSelectOption) onSelectOption(opt);
  };

  return (
    <div className={`w-full rounded-2xl bg-neutral-50/80 border border-neutral-200/90 p-3.5 sm:p-4 space-y-3 ${compact ? 'text-xs' : ''}`}>
      
      {/* Title with Correios Badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#00416b] text-[#ffe600] flex items-center justify-center font-black text-[10px] tracking-tighter">
            C
          </div>
          <span className="font-sans font-bold text-xs uppercase tracking-wider text-neutral-900 flex items-center gap-1.5">
            <span>Calcular Frete Correios</span>
            <span className="text-[10px] font-mono text-neutral-400 font-normal">SEDEX &bull; PAC</span>
          </span>
        </div>

        <a
          href="https://buscacepinter.correios.com.br/app/endereco/index.php"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-mono text-neutral-500 hover:text-black underline"
        >
          Não sei meu CEP
        </a>
      </div>

      {/* Form Input */}
      <form onSubmit={handleCalculate} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            inputMode="numeric"
            placeholder="00000-000"
            value={cepInput}
            onChange={handleCepChange}
            className="w-full bg-white border border-neutral-300 rounded-xl px-3.5 py-2 text-xs font-mono text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading || cepInput.replace(/\D/g, '').length < 8}
          className="px-4 py-2 bg-[#141210] hover:bg-[#C8570F] disabled:bg-neutral-300 text-[#EDE6DA] text-xs font-bold uppercase rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-2xs flex-shrink-0 font-mono"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#EDE6DA]" />
          ) : (
            <>
              <Truck className="w-3.5 h-3.5 text-[#C8570F]" />
              <span>Calcular</span>
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-1.5 text-rose-600 text-[11px] font-sans">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Resolved Address */}
      {address && (
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-600 pt-0.5">
          <MapPin className="w-3 h-3 text-neutral-800 flex-shrink-0" />
          <span>
            {address.neighborhood ? `${address.neighborhood}, ` : ''}
            <strong className="text-neutral-900">{address.city} - {address.state}</strong>
          </span>
        </div>
      )}

      {/* Options Cards */}
      {options && options.length > 0 && (
        <div className="space-y-2 pt-1">
          {options.map((opt) => {
            const isSelected = selectedService === opt.serviceId;
            return (
              <div
                key={opt.serviceId}
                onClick={() => handleSelect(opt)}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-white border-black ring-1 ring-black shadow-xs'
                    : 'bg-white/70 border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                      isSelected
                        ? 'border-black bg-black text-[#C8570F]'
                        : 'border-neutral-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <strong className="text-xs font-black uppercase text-neutral-900 font-sans">
                        {opt.name}
                      </strong>
                      {opt.badge && (
                        <span
                          className={`text-[8.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-md ${
                            opt.badge === 'Frete Grátis'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-neutral-100 text-neutral-700'
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10.5px] text-neutral-500 font-sans block">
                      {opt.deliveryEstimateText}
                    </span>
                  </div>
                </div>

                <div className="text-right font-mono flex-shrink-0">
                  {opt.price === 0 ? (
                    <span className="text-xs font-black text-emerald-700 uppercase">GRÁTIS</span>
                  ) : (
                    <span className="text-xs font-black text-neutral-900">
                      R$ {opt.price.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          <div className="pt-1 text-[10px] text-neutral-400 font-mono text-center">
            Origem: Confecção Própria VintaMOC &bull; Montes Claros - MG
          </div>
        </div>
      )}

    </div>
  );
}