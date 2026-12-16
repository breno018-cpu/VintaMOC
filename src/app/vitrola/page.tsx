'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Disc3,
  Truck,
  ShieldCheck,
  Zap,
  Check,
  Layers
} from 'lucide-react';
import VintaMocCustomShapeLoader from '@/components/VintaMocCustomShapeLoader';
import VintaMocRetroVitrolaLoader from '@/components/VintaMocRetroVitrolaLoader';
import {
  VintaMocVitrolaModalLoader,
  VintaMocVitrolaInlineLoader
} from '@/components/VintaMocVitrolaLoader';
import { useProductTransition } from '@/context/ProductTransitionContext';

export default function VitrolaShowcasePage() {
  const [manualProgress, setManualProgress] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fillMode, setFillMode] = useState<'solid' | 'inverted'>('solid');
  const [showDividingLine, setShowDividingLine] = useState(true);
  const [selectedSize, setSelectedSize] = useState<'sm' | 'md' | 'lg' | 'hero'>('lg');
  const [activeTab, setActiveTab] = useState<'custom-shape' | 'spinning-vinyl'>('custom-shape');
  const [showModalDemo, setShowModalDemo] = useState(false);
  const { triggerDemoAnimation } = useProductTransition();

  // Auto-play progress simulation loop
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setManualProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return Math.min(100, Math.round((prev + 1) * 10) / 10);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setManualProgress(0);
  };

  const handleStartPlay = () => {
    if (manualProgress >= 100) {
      setManualProgress(0);
    }
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-[#EDE6DA] text-[#141210] font-sans selection:bg-[#C8570F] selection:text-[#EDE6DA] pb-24">
      
      {/* 1. Header Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#141210]/15 px-4 sm:px-8 py-3.5 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#141210]/70 hover:text-[#C8570F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar à Loja</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black uppercase tracking-[-0.04em] font-sans text-[#141210]">
              VINTAMOC
            </span>
            <span className="text-xs font-mono font-bold text-[#C8570F] uppercase tracking-widest hidden sm:inline">
              // CUSTOM SHAPE LOADING BAR
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE6DA] border border-[#141210]/20 text-[10px] font-mono text-[#141210] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-ping" />
            <span>SHAPE PROGRESS</span>
          </div>
        </div>
      </header>

      {/* 2. Hero Presentation Title */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-6 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#141210] text-[10px] font-mono tracking-widest uppercase border border-[#141210]/20 shadow-2xs font-bold">
          <span className="w-2 h-2 rounded-full bg-[#C8570F]" />
          <span>A PRÓPRIA VITROLA É A BARRA DE CARREGAMENTO</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141210] font-sans">
          Barra de Carregamento com Silhueta da Vitrola
        </h1>

        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[#141210]/75 font-sans leading-relaxed">
          A ilustração inteira funciona como a barra de carregamento. O preenchimento percorre horizontalmente
          a silhueta da vitrola (da esquerda para a direita), contido estritamente dentro dos seus contornos externos,
          com corte vertical exato correspondente ao percentual real de progresso.
        </p>

        {/* View Switcher: Custom Shape vs Rotating Vinyl */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('custom-shape')}
            className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
              activeTab === 'custom-shape'
                ? 'bg-[#141210] text-[#EDE6DA] shadow-md'
                : 'bg-white text-[#141210] border border-[#141210]/20 hover:border-black'
            }`}
          >
            Formato da Vitrola (Custom Shape)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('spinning-vinyl')}
            className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
              activeTab === 'spinning-vinyl'
                ? 'bg-[#141210] text-[#EDE6DA] shadow-md'
                : 'bg-white text-[#141210] border border-[#141210]/20 hover:border-black'
            }`}
          >
            Disco Giratório com Braço Fixo
          </button>
        </div>
      </section>

      {/* 3. Interactive Main Lab Deck */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left / Top: Master Loading Bar Display */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#141210] shadow-[6px_6px_0px_#141210] space-y-6 relative">
          
          <div className="flex items-center justify-between border-b border-[#141210]/10 pb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-pulse" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#141210]">
                {activeTab === 'custom-shape' ? 'CUSTOM SHAPE // SILHUETA DA VITROLA' : 'RETRO LOADER // VINIL 33 RPM'}
              </span>
            </div>

            {/* Mode & Size Controls */}
            <div className="flex items-center gap-2">
              {activeTab === 'custom-shape' && (
                <div className="flex items-center gap-1 bg-[#EDE6DA] p-1 rounded-xl border border-[#141210]/20 text-[10px] font-mono">
                  <button
                    type="button"
                    onClick={() => setFillMode('solid')}
                    className={`px-2 py-0.5 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                      fillMode === 'solid' ? 'bg-[#141210] text-[#EDE6DA]' : 'text-[#141210]/60'
                    }`}
                  >
                    Sólido
                  </button>
                  <button
                    type="button"
                    onClick={() => setFillMode('inverted')}
                    className={`px-2 py-0.5 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                      fillMode === 'inverted' ? 'bg-[#141210] text-[#EDE6DA]' : 'text-[#141210]/60'
                    }`}
                  >
                    Invertido
                  </button>
                </div>
              )}

              <div className="flex items-center gap-1 bg-[#EDE6DA] p-1 rounded-xl border border-[#141210]/20 text-[10px] font-mono">
                {(['sm', 'md', 'lg', 'hero'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2 py-0.5 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#141210] text-[#EDE6DA]'
                        : 'text-[#141210]/60 hover:text-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Master Loader Display Area */}
          <div className="flex flex-col items-center justify-center py-4 min-h-[300px]">
            {activeTab === 'custom-shape' ? (
              <VintaMocCustomShapeLoader
                progress={manualProgress}
                fillMode={fillMode}
                size={selectedSize}
                showPercentage={true}
                showDividingLine={showDividingLine}
                label={
                  manualProgress >= 100
                    ? '100% CARREGAMENTO CONCLUÍDO'
                    : `CARREGANDO VITROLA (${Math.round(manualProgress)}%)`
                }
              />
            ) : (
              <VintaMocRetroVitrolaLoader
                progress={manualProgress}
                size={selectedSize}
                showProgressTrack={true}
                showCompletionBadge={true}
              />
            )}
          </div>

          {/* Interactive Progress Controller Deck */}
          <div className="bg-[#EDE6DA]/70 rounded-2xl p-4 border border-[#141210]/20 space-y-3 font-mono">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#141210] uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#C8570F]" />
                <span>Controle Matemático de Progresso (0 a 100)</span>
              </span>
              <span className="font-black text-[#C8570F] text-sm">
                {Math.round(manualProgress)}%
              </span>
            </div>

            {/* Range Slider for Manual Scrubbing */}
            <input
              type="range"
              min="0"
              max="100"
              value={manualProgress}
              onChange={(e) => {
                setIsPlaying(false);
                setManualProgress(Number(e.target.value));
              }}
              className="w-full accent-[#C8570F] bg-white h-2.5 rounded-lg cursor-pointer border border-[#141210]/20"
            />

            {/* Quick Step Jump Buttons (0%, 25%, 50%, 75%, 100%) */}
            <div className="flex items-center gap-1.5 pt-1">
              {[0, 25, 50, 75, 100].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setManualProgress(step);
                  }}
                  className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                    Math.round(manualProgress) === step
                      ? 'bg-[#141210] text-white border-black shadow-xs'
                      : 'bg-white text-black border-[#141210]/30 hover:border-black'
                  }`}
                >
                  {step}%
                </button>
              ))}
            </div>

            {/* Action Buttons: Play Simulation / Reset / Laser Toggle */}
            <div className="flex items-center gap-2 pt-2 flex-wrap">
              {isPlaying ? (
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="flex-1 py-2.5 px-4 bg-white border border-[#141210] hover:bg-[#141210] hover:text-white text-[#141210] font-bold text-xs uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar Simulação</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartPlay}
                  className="flex-1 py-2.5 px-4 bg-[#141210] hover:bg-[#C8570F] text-white font-bold text-xs uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#C8570F]" />
                  <span>{manualProgress >= 100 ? 'Reiniciar Carregamento' : 'Simular Preenchimento Fluido'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="py-2.5 px-3 bg-white hover:bg-[#141210] hover:text-white text-[#141210] border border-[#141210] text-xs rounded-xl transition-all cursor-pointer"
                title="Resetar para 0%"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {activeTab === 'custom-shape' && (
                <button
                  type="button"
                  onClick={() => setShowDividingLine(!showDividingLine)}
                  className={`py-2.5 px-3 text-[11px] font-bold rounded-xl border transition-all cursor-pointer ${
                    showDividingLine
                      ? 'bg-[#C8570F] text-white border-[#C8570F]'
                      : 'bg-white text-black border-[#141210]/30'
                  }`}
                  title="Ativar/Desativar Linha Laser Vertical"
                >
                  {showDividingLine ? 'Laser: ON' : 'Laser: OFF'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Integration Tests & Modes */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card 1: Test Full-screen Cinematic Transition Loader */}
          <div className="bg-white rounded-3xl p-6 border-2 border-[#141210] shadow-[4px_4px_0px_#141210] space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#C8570F]" />
              <h3 className="text-base font-black uppercase text-[#141210] tracking-tight">
                Transição de Catálogo da Peça
              </h3>
            </div>

            <p className="text-xs text-[#141210]/70 font-sans">
              Ao abrir as especificações de uma roupa no catálogo, a vitrola executa o preenchimento
              horizontal antes de revelar a página.
            </p>

            <button
              type="button"
              onClick={() => triggerDemoAnimation({
                name: 'Camiseta Heavyweight 260g Acid Wash Vintage',
                slug: 'camiseta-oversized-acid-wash-vintage'
              })}
              className="w-full py-3.5 px-4 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase tracking-wider font-mono rounded-2xl transition-all flex items-center justify-center gap-2 shadow-md hover:scale-101 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#C8570F]" />
              <span>Testar Transição Completa</span>
            </button>
          </div>

          {/* Card 2: Modal Loader (Checkout / Order Processing) */}
          <div className="bg-white rounded-3xl p-6 border-2 border-[#141210] shadow-[4px_4px_0px_#141210] space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#C8570F]" />
              <h3 className="text-base font-black uppercase text-[#141210] tracking-tight">
                Modal de Checkout Seguro
              </h3>
            </div>

            <p className="text-xs text-[#141210]/70 font-sans">
              Utilizado na finalização de pedido para criptografia SSL e emissão do PIX instantâneo.
            </p>

            <button
              type="button"
              onClick={() => setShowModalDemo(true)}
              className="w-full py-3 px-4 bg-white border-2 border-[#141210] hover:bg-[#141210] hover:text-[#EDE6DA] text-[#141210] font-bold text-xs uppercase tracking-wider font-mono rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Abrir Modal de Processamento Vitrola</span>
            </button>
          </div>

          {/* Card 3: Inline Loaders for Buttons & Shipping */}
          <div className="bg-white rounded-3xl p-6 border-2 border-[#141210] shadow-[4px_4px_0px_#141210] space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#C8570F]" />
              <h3 className="text-base font-black uppercase text-[#141210] tracking-tight">
                Loaders Inline & Frete Correios
              </h3>
            </div>

            <p className="text-xs text-[#141210]/70 font-sans">
              Versões compactas para botões de compra rápida e cálculo de frete.
            </p>

            <div className="space-y-3 pt-1">
              <VintaMocVitrolaInlineLoader text="Calculando Frete Correios..." />
              <br />
              <VintaMocVitrolaInlineLoader text="Reservando Tamanho GG no Estoque..." />
            </div>
          </div>

        </div>

      </main>

      {/* 4. The 5 Mathematical Progression Steps Section (0%, 25%, 50%, 75%, 100%) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8570F] font-bold">
            PROGRESSÃO MATEMÁTICA CONFORME ESPECIFICAÇÃO
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141210]">
            Os 5 Estados de Preenchimento da Silhueta
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[0, 25, 50, 75, 100].map((step) => {
            const descriptions: Record<number, string> = {
              0: 'Completamente vazia, apenas contornos.',
              25: 'Primeiro quarto da silhueta preenchido.',
              50: 'Metade esquerda preenchida.',
              75: 'Três quartos da ilustração preenchidos.',
              100: 'Completamente preenchida.'
            };

            return (
              <div
                key={step}
                onClick={() => {
                  setIsPlaying(false);
                  setManualProgress(step);
                }}
                className={`bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer flex flex-col items-center shadow-xs hover:shadow-md ${
                  Math.round(manualProgress) === step
                    ? 'border-[#C8570F] ring-2 ring-[#C8570F]/30 scale-102'
                    : 'border-[#141210]'
                }`}
              >
                <div className="font-mono text-xs font-black bg-[#141210] text-[#EDE6DA] px-2.5 py-0.5 rounded-full mb-3">
                  {step}%
                </div>
                <div className="w-28 h-28 flex items-center justify-center">
                  <VintaMocCustomShapeLoader
                    progress={step}
                    fillMode={fillMode}
                    size="auto"
                    showPercentage={false}
                    showDividingLine={showDividingLine}
                  />
                </div>
                <p className="text-[10.5px] font-mono text-center text-[#141210]/70 mt-3 leading-tight">
                  {descriptions[step]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Demo Modal when triggered */}
      {showModalDemo && (
        <VintaMocVitrolaModalLoader
          isOpen={showModalDemo}
          title="VINTAMOC STUDIO"
          subtitle="Criptografando dados SSL 256-Bit e gerando PIX oficial..."
          indeterminate={false}
          progress={manualProgress}
          onClose={() => setShowModalDemo(false)}
        />
      )}

      {/* Floating Close Button for Demo Modal */}
      {showModalDemo && (
        <button
          type="button"
          onClick={() => setShowModalDemo(false)}
          className="fixed top-6 right-6 z-[100000] px-4 py-2 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-mono text-xs font-bold uppercase rounded-full shadow-2xl cursor-pointer"
        >
          Fechar Demonstração
        </button>
      )}

    </div>
  );
}
