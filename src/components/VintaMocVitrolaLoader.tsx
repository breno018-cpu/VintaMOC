'use client';

import React from 'react';
import { ShieldCheck, Disc3 } from 'lucide-react';
import VintaMocRetroVitrolaLoader from './VintaMocRetroVitrolaLoader';
import VintaMocCustomShapeLoader from './VintaMocCustomShapeLoader';

export { VintaMocRetroVitrolaLoader, VintaMocCustomShapeLoader };

export interface VintaMocVitrolaLoaderProps {
  progress?: number;
  indeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'auto';
  label?: string;
  subtitle?: string;
  showProgressBar?: boolean;
  showVuMeter?: boolean;
  className?: string;
}

/**
 * 1. O SÍMBOLO DA VITROLA RETRÔ OFICIAL VINTAMOC
 * Fiel à ilustração fornecida: linhas pretas, fundo branco, disco giratório
 * com barra de progresso integrada e braço fonográfico estacionário sobre o vinil.
 */
export function VintaMocVitrolaTurntable({
  progress,
  size = 'md',
  isSpinning = true,
  className = ''
}: {
  progress?: number;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  isSpinning?: boolean;
  className?: string;
}) {
  return (
    <VintaMocRetroVitrolaLoader
      progress={progress}
      size={size}
      showProgressTrack={false}
      showCompletionBadge={true}
      className={className}
    />
  );
}

/**
 * 2. BARRA DE CARREGAMENTO VITROLA INTEGRADA (0% A 100%)
 */
export function VintaMocVitrolaProgressBar({
  progress = 0,
  indeterminate = false,
  label,
  subtitle = 'VINTAMOC STUDIO // MONTES CLAROS MG',
  showVuMeter = true,
  className = ''
}: {
  progress?: number;
  indeterminate?: boolean;
  label?: string;
  subtitle?: string;
  showVuMeter?: boolean;
  className?: string;
}) {
  return (
    <VintaMocRetroVitrolaLoader
      progress={indeterminate ? undefined : progress}
      size="md"
      label={label}
      showProgressTrack={true}
      showCompletionBadge={true}
      theme="white"
      className={className}
    />
  );
}

/**
 * 3. COMPONENTE COMPACTO / INLINE (PARA BOTÕES, FRETE E CARDS)
 */
export function VintaMocVitrolaInlineLoader({
  text = 'Calculando Frete Correios...',
  className = ''
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#141210] text-[#141210] font-mono text-xs shadow-2xs select-none ${className}`}>
      <Disc3 className="w-4 h-4 text-[#C8570F] animate-[spin_2.5s_linear_infinite]" />
      <span className="font-bold tracking-tight text-[11px]">{text}</span>
    </div>
  );
}

/**
 * 4. VITROLA FULLSCREEN / MODAL LOADER
 * Animação completa para transições de catálogo e checkout seguro.
 */
export function VintaMocVitrolaModalLoader({
  isOpen = true,
  title = 'VINTAMOC STUDIO',
  subtitle = 'Carregando Peça do Drop Autoral...',
  progress,
  indeterminate = true,
  onClose
}: {
  isOpen?: boolean;
  title?: string;
  subtitle?: string;
  progress?: number;
  indeterminate?: boolean;
  onClose?: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carregando VintaMOC"
      className="fixed inset-0 z-[99999] bg-[#EDE6DA]/95 backdrop-blur-md text-[#141210] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-300 font-sans"
    >
      {/* Header Letterbox */}
      <div className="absolute top-0 inset-x-0 h-12 bg-white/90 border-b border-[#B5AA9C]/50 flex items-center justify-between px-6 font-mono text-[9.5px] tracking-widest text-[#141210]/70 uppercase z-10">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-ping" />
          VINTAMOC // PLATAFORMA OFICIAL
        </span>
        <span className="hidden sm:inline">MONTES CLAROS &bull; MG &bull; BRASIL</span>
      </div>

      {/* Main Assembly Card */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-md w-full bg-white p-6 sm:p-8 rounded-3xl border border-[#141210] shadow-2xl space-y-4">
        
        {/* Exact Retro Vitrola Loader */}
        <VintaMocRetroVitrolaLoader
          progress={indeterminate ? undefined : progress}
          size="lg"
          showProgressTrack={true}
          label={subtitle}
        />

        <div className="space-y-1 pt-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#141210] uppercase tracking-[-0.04em]">
            {title}
          </h2>
          <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-[#141210]/60">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8570F]" />
            <span>ALFAIATARIA STREETWEAR 260G // DROP LIMITADO</span>
          </div>
        </div>
      </div>

      {/* Footer Letterbox */}
      <div className="absolute bottom-0 inset-x-0 h-10 bg-white/90 border-t border-[#B5AA9C]/50 flex items-center justify-between px-6 font-mono text-[9px] tracking-widest text-[#141210]/60 uppercase z-10">
        <span>SISTEMA DE LEITURA ANALÓGICA 33 RPM</span>
        <span className="text-[#C8570F]">VINTAMOC STUDIO</span>
      </div>
    </div>
  );
}
