'use client';

import React, { useEffect, useState } from 'react';

export interface VintaMocCustomShapeLoaderProps {
  /**
   * Real progress value from 0 to 100.
   * If omitted or undefined, automatically animates in fluid continuous loop.
   */
  progress?: number;
  /** Whether the progress is in continuous indeterminate loop mode */
  indeterminate?: boolean;
  /**
   * Preenchimento da área carregada:
   * 'solid': Preto sólido puro preenchendo a silhueta (conforme especificação principal)
   * 'inverted': Preto sólido com linhas internas invertidas em branco
   */
  fillMode?: 'solid' | 'inverted';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'auto';
  /** Whether to show a numeric percentage badge */
  showPercentage?: boolean;
  /** Custom status label */
  label?: string;
  /** Whether to show a colored vertical laser edge at the cut-off line */
  showDividingLine?: boolean;
  /** Color of the vertical dividing edge line (default: #C8570F VintaMoc burnt orange) */
  dividingLineColor?: string;
  /** Callback fired when reaching 100% */
  onComplete?: () => void;
  /** Additional wrapper classes */
  className?: string;
}

/**
 * BARRA DE CARREGAMENTO COM FORMATO PERSONALIZADO (CUSTOM SHAPE LOADING BAR)
 * 
 * A própria silhueta da vitrola retrô é a barra de carregamento.
 * O preenchimento percorre horizontalmente a ilustração, da esquerda para a direita,
 * estritamente contido dentro de todos os contornos da vitrola (base, tampa, disco, braço),
 * sem criar barras retangulares externas.
 */
export default function VintaMocCustomShapeLoader({
  progress,
  indeterminate = false,
  fillMode = 'solid',
  size = 'md',
  showPercentage = true,
  label,
  showDividingLine = true,
  dividingLineColor = '#C8570F',
  onComplete,
  className = ''
}: VintaMocCustomShapeLoaderProps) {
  const isControlled = typeof progress === 'number' && !isNaN(progress);
  const [internalProgress, setInternalProgress] = useState(isControlled ? progress! : 0);

  // Auto-progression loop when indeterminate or uncontrolled
  useEffect(() => {
    if (isControlled && !indeterminate) {
      setInternalProgress(progress!);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current = (current + 0.8) % 100;
      setInternalProgress(current);
    }, 30);

    return () => clearInterval(interval);
  }, [isControlled, indeterminate, progress]);

  const clampedProgress = Math.min(100, Math.max(0, internalProgress));
  const isFinished = clampedProgress >= 100;

  useEffect(() => {
    if (isFinished && onComplete) {
      onComplete();
    }
  }, [isFinished, onComplete]);

  // Mathematical horizontal coordinates of the vitrola bounds in 500x500 space
  // Leftmost edge: x = 65 (outer lid corner)
  // Rightmost edge: x = 438 (front-right suitcase corner)
  const xMin = 65;
  const xMax = 438;
  const vitrolaWidth = xMax - xMin; // 373px
  const currentFillX = xMin + (clampedProgress / 100) * vitrolaWidth;

  // Responsive sizing map
  const sizeMap = {
    sm: { width: 150, height: 150, text: 'text-[10px]' },
    md: { width: 230, height: 230, text: 'text-xs' },
    lg: { width: 310, height: 310, text: 'text-sm' },
    hero: { width: 420, height: 420, text: 'text-base' },
    auto: { width: '100%', height: 'auto', text: 'text-xs' }
  }[size];

  // Unique SVG clipPath IDs to prevent collision across multiple instances
  const clipId = React.useId().replace(/:/g, '');
  const silhouetteClipId = `vitrola-sil-${clipId}`;
  const progressClipId = `vitrola-prog-${clipId}`;

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      
      {/* Container SVG da Vitrola Loading Bar */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: typeof sizeMap.width === 'number' ? `${sizeMap.width}px` : sizeMap.width,
          maxWidth: '100%'
        }}
      >
        <svg
          viewBox="0 0 500 500"
          className="w-full h-auto overflow-visible"
          fill="none"
          stroke="#000000"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Silhueta Externa Exata da Vitrola */}
            <clipPath id={silhouetteClipId}>
              <polygon points="
                225,470 
                92,370 
                92,270 
                65,125 
                295,48 
                332,2 
                332,188 
                438,198 
                438,375 
                225,470
              " />
            </clipPath>

            {/* Janela de Recorte Horizontal (Corte Vertical Perfeito da Esquerda para a Direita) */}
            <clipPath id={progressClipId}>
              <rect
                x="0"
                y="0"
                width={currentFillX}
                height="500"
                className="transition-[width] duration-150 ease-out"
              />
            </clipPath>
          </defs>

          {/* ========================================================
              CAMADA 1: A VITROLA ORIGINAL EM CONTORNO (0% PREENCHIMENTO)
              Aparece com seu contorno preto, sem preenchimento interno.
              ======================================================== */}
          <g stroke="#000000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff">
            {/* Face Lateral Esquerda */}
            <polygon points="92,270 225,285 225,470 92,370" />
            {/* Grade do Alto-Falante */}
            <polygon points="112,325 202,370 202,425 112,380" strokeWidth="2.5" />
            <g strokeWidth="1.4" opacity="0.7">
              <line x1="112" y1="340" x2="202" y2="385" />
              <line x1="112" y1="355" x2="202" y2="400" />
              <line x1="112" y1="370" x2="202" y2="415" />
              <line x1="135" y1="334" x2="135" y2="390" />
              <line x1="155" y1="344" x2="155" y2="400" />
              <line x1="175" y1="354" x2="175" y2="410" />
            </g>

            {/* Face Frontal da Maleta */}
            <polygon points="225,285 438,198 438,375 225,470" />
            <rect x="330" y="338" width="16" height="12" rx="2" strokeWidth="2.5" />
            <rect x="306" y="394" width="7" height="15" rx="1.5" strokeWidth="2" />
            <rect x="364" y="368" width="7" height="15" rx="1.5" strokeWidth="2" />
            <path d="M 312 405 C 330 415, 350 400, 368 379" strokeWidth="7" strokeLinecap="round" fill="none" />

            {/* Deck Superior */}
            <polygon points="92,270 225,285 438,198 305,183" />
            <ellipse cx="230" cy="340" rx="4" ry="2.5" strokeWidth="2" />
            <ellipse cx="242" cy="335" rx="4" ry="2.5" strokeWidth="2" />

            {/* Tampa Aberta Inclinada */}
            <polygon points="92,270 102,78 332,2 332,188" />
            <polygon points="102,78 65,125 92,270" />
            <polygon points="102,78 65,125 295,48 332,2" />
            <rect x="210" y="24" width="16" height="10" rx="2" fill="#000000" />
            <polygon points="125,105 285,52 285,170 125,220" strokeWidth="2" />
            <polygon points="135,115 265,72 265,160 135,200" fill="#000000" />
            <g transform="rotate(-18 160 150)">
              <text x="146" y="146" fill="#ffffff" fontSize="18" fontWeight="900" fontStyle="italic" letterSpacing="2">
                VINTAMOC
              </text>
            </g>

            {/* Disco de Vinil */}
            <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="#ffffff" strokeWidth="3" />
            <ellipse cx="298" cy="286" rx="124" ry="63" transform="rotate(-13 298 286)" fill="none" strokeWidth="1" opacity="0.3" />
            <ellipse cx="298" cy="286" rx="105" ry="53" transform="rotate(-13 298 286)" fill="none" strokeWidth="1" opacity="0.3" />
            <ellipse cx="298" cy="286" rx="85" ry="43" transform="rotate(-13 298 286)" fill="none" strokeWidth="1" opacity="0.3" />
            <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" strokeWidth="2" />
            <ellipse cx="298" cy="286" rx="6" ry="3.5" transform="rotate(-13 298 286)" fill="#000000" />
            <line x1="298" y1="286" x2="298" y2="274" strokeWidth="2.5" />

            {/* Braço Fonográfico */}
            <polygon points="140,285 178,260 190,270 152,295" strokeWidth="3" />
            <line x1="175" y1="272" x2="304" y2="280" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="290,275 312,277 310,289 288,287" strokeWidth="2.5" />
            <circle cx="304" cy="282" r="2.5" fill="#000000" />
          </g>

          {/* ========================================================
              CAMADA 2: O PREENCHIMENTO HORIZONTAL PROGRESSIVO
              Recortado rigorosamente pela silhueta da vitrola
              e pela janela vertical de progresso (X = currentFillX).
              ======================================================== */}
          {clampedProgress > 0 && (
            <g clipPath={`url(#${progressClipId})`}>
              {/* O preenchimento preto fica confinado à silhueta */}
              <g clipPath={`url(#${silhouetteClipId})`}>
                
                {/* 1. Bloco de Preto Sólido */}
                <rect x="0" y="0" width="500" height="500" fill="#141210" />

                {/* 2. Se modo 'inverted', renderiza linhas internas em branco no lado preenchido */}
                {fillMode === 'inverted' && (
                  <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <line x1="225" y1="285" x2="225" y2="470" />
                    <line x1="92" y1="270" x2="225" y2="285" />
                    <line x1="225" y1="285" x2="438" y2="198" />
                    <line x1="102" y1="78" x2="92" y2="270" />
                    <line x1="102" y1="78" x2="332" y2="2" />
                    <polygon points="112,325 202,370 202,425 112,380" strokeWidth="2" />
                    <path d="M 312 405 C 330 415, 350 400, 368 379" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                    <polygon points="125,105 285,52 285,170 125,220" strokeWidth="1.5" />
                    <g transform="rotate(-18 160 150)">
                      <text x="146" y="146" fill="#C8570F" fontSize="18" fontWeight="900" fontStyle="italic" letterSpacing="2">
                        VINTAMOC
                      </text>
                    </g>
                    <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" strokeWidth="2.5" />
                    <ellipse cx="298" cy="286" rx="115" ry="58" transform="rotate(-13 298 286)" strokeWidth="1" opacity="0.5" />
                    <ellipse cx="298" cy="286" rx="90" ry="45" transform="rotate(-13 298 286)" strokeWidth="1" opacity="0.5" />
                    <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" fill="#C8570F" stroke="#ffffff" strokeWidth="2" />
                    <line x1="175" y1="272" x2="304" y2="280" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="304" cy="282" r="3" fill="#C8570F" stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                )}

                {/* 3. Linha Divisória Perfeitamente Vertical */}
                {showDividingLine && clampedProgress < 100 && (
                  <line
                    x1={currentFillX}
                    y1="0"
                    x2={currentFillX}
                    y2="500"
                    stroke={dividingLineColor}
                    strokeWidth="3.5"
                  />
                )}
              </g>
            </g>
          )}

          {/* ========================================================
              CAMADA 3: O CONTORNO EXTERNO NÍTIDO DA SILHUETA
              Garante acabamento vetorial perfeito na borda externa
              ======================================================== */}
          <polygon
            points="
              225,470 
              92,370 
              92,270 
              65,125 
              295,48 
              332,2 
              332,188 
              438,198 
              438,375 
              225,470
            "
            fill="none"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Rótulo e Percentual de Carregamento */}
      {(showPercentage || label) && (
        <div className="mt-3 flex items-center justify-between gap-4 font-mono w-full max-w-xs text-xs font-bold text-[#141210]">
          <span className="truncate opacity-80 uppercase tracking-wider">
            {label || (isFinished ? 'Carregamento Completo' : 'Carregando Vitrola...')}
          </span>
          {showPercentage && (
            <span className="font-black text-sm text-[#C8570F] shrink-0">
              {Math.round(clampedProgress)}%
            </span>
          )}
        </div>
      )}

    </div>
  );
}
