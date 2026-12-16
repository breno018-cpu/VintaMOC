'use client';

import React, { useEffect, useState, useRef } from 'react';

export interface VintaMocRetroVitrolaLoaderProps {
  /**
   * Real progress value from 0 to 100.
   * If omitted or undefined, runs in continuous indeterminate loading loop.
   */
  progress?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'auto';
  /** Optional custom text label */
  label?: string;
  /** Whether to show the minimalist integrated linear progress bar below */
  showProgressTrack?: boolean;
  /** Whether to show the discrete completion badge when reaching 100% */
  showCompletionBadge?: boolean;
  /** Background theme: 'white' | 'offwhite' | 'dark' | 'transparent' */
  theme?: 'white' | 'offwhite' | 'dark' | 'transparent';
  /** Accent color for the progress fill (default: #C8570F VintaMoc burnt orange) */
  accentColor?: string;
  /** Callback fired when progress reaches 100 */
  onComplete?: () => void;
  /** Additional container classes */
  className?: string;
}

/**
 * BARRA DE CARREGAMENTO VITROLA RETRÔ VINTAMOC
 * 
 * Baseada 100% na ilustração original em traços pretos e estética minimalista retrô.
 * O disco de vinil gira continuamente no sentido horário enquanto o braço permanece
 * fixo posicionado sobre o disco. A barra de progresso é integrada visualmente ao disco
 * de vinil (0% a 100%). Ao atingir 100%, o disco desacelera suavemente e surge um indicador
 * discreto de conclusão.
 */
export default function VintaMocRetroVitrolaLoader({
  progress,
  size = 'md',
  label,
  showProgressTrack = true,
  showCompletionBadge = true,
  theme = 'transparent',
  accentColor = '#C8570F',
  onComplete,
  className = ''
}: VintaMocRetroVitrolaLoaderProps) {
  const isDeterminate = typeof progress === 'number' && !isNaN(progress);
  const clampedProgress = isDeterminate ? Math.min(100, Math.max(0, progress!)) : 0;
  const isFinished = isDeterminate && clampedProgress >= 100;

  // Rotation tracking for smooth deceleration at 100%
  const [rotationAngle, setRotationAngle] = useState(0);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const speedRef = useRef<number>(144); // degrees per second (approx 24 RPM)

  useEffect(() => {
    // If finished, smoothly decelerate speed to 0
    if (isFinished) {
      if (onComplete) onComplete();
    }
  }, [isFinished, onComplete]);

  useEffect(() => {
    const updateRotation = (time: number) => {
      if (lastTimeRef.current !== null) {
        const delta = (time - lastTimeRef.current) / 1000;

        if (isFinished) {
          // Smooth deceleration curve
          speedRef.current = Math.max(0, speedRef.current - delta * 120);
        } else {
          // Normal running speed
          speedRef.current = 144;
        }

        if (speedRef.current > 0) {
          setRotationAngle((prev) => (prev + speedRef.current * delta) % 360);
        }
      }
      lastTimeRef.current = time;

      if (!isFinished || speedRef.current > 0) {
        animFrameRef.current = requestAnimationFrame(updateRotation);
      }
    };

    animFrameRef.current = requestAnimationFrame(updateRotation);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isFinished]);

  // Size dimensions
  const sizeMap = {
    sm: { width: 140, height: 140, fontSize: 'text-[9px]' },
    md: { width: 220, height: 220, fontSize: 'text-xs' },
    lg: { width: 300, height: 300, fontSize: 'text-sm' },
    hero: { width: 400, height: 400, fontSize: 'text-base' },
    auto: { width: '100%', height: 'auto', fontSize: 'text-xs' }
  }[size];

  // Theme color mapping
  const bgCardClass = {
    white: 'bg-white text-[#141210] border border-[#141210]/20 shadow-sm',
    offwhite: 'bg-[#EDE6DA] text-[#141210] border border-[#B5AA9C]/40 shadow-sm',
    dark: 'bg-[#141210] text-[#EDE6DA] border border-[#B5AA9C]/30 shadow-xl',
    transparent: 'bg-transparent text-current'
  }[theme];

  // Elliptical perimeter for vinyl progress ring (~660px)
  const vinylPerimeter = 660;
  const strokeDashoffset = isDeterminate
    ? vinylPerimeter * (1 - clampedProgress / 100)
    : vinylPerimeter * 0.35; // default visible loop

  return (
    <div className={`flex flex-col items-center justify-center select-none ${bgCardClass} p-3 sm:p-5 rounded-2xl ${className}`}>
      
      {/* Container da Vitrola Ilustrada em SVG */}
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
          {/* ========================================================
              CAMADA 1: A ESTRUTURA DA MALETA & TAMPA ABERTA (ESTÁTICA)
              Fiel à ilustração original: traços pretos sobre fundo branco
              ======================================================== */}
          
          {/* Face Lateral Esquerda do Gabinete */}
          <polygon
            points="92,270 225,285 225,470 92,370"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />

          {/* Grelha do Alto-falante Lateral */}
          <polygon
            points="112,325 202,370 202,425 112,380"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="2.5"
          />
          {/* Ranhuras da Grade de Som */}
          <g stroke="#000000" strokeWidth="1.2" opacity="0.75">
            <line x1="112" y1="340" x2="202" y2="385" />
            <line x1="112" y1="355" x2="202" y2="400" />
            <line x1="112" y1="370" x2="202" y2="415" />
            <line x1="135" y1="334" x2="135" y2="390" />
            <line x1="155" y1="344" x2="155" y2="400" />
            <line x1="175" y1="354" x2="175" y2="410" />
          </g>

          {/* Face Frontal da Maleta */}
          <polygon
            points="225,285 438,198 438,375 225,470"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />
          {/* Fecho Central */}
          <rect
            x="330"
            y="338"
            width="16"
            height="12"
            rx="2"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="2"
          />
          {/* Alça Frontal com Suportes */}
          <rect x="306" y="394" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" strokeWidth="2" />
          <rect x="364" y="368" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" strokeWidth="2" />
          <path
            d="M 312 405 C 330 415, 350 400, 368 379"
            stroke="#000000"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Plano Superior do Deck da Vitrola */}
          <polygon
            points="92,270 225,285 438,198 305,183"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />
          {/* Botões Giratórios de Volume e Velocidade */}
          <ellipse cx="230" cy="340" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" strokeWidth="2" />
          <ellipse cx="242" cy="335" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" strokeWidth="2" />

          {/* Tampa Aberta Inclinada (Estrutura Externa) */}
          <polygon
            points="92,270 102,78 332,2 332,188"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />
          <polygon
            points="102,78 65,125 92,270"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />
          <polygon
            points="102,78 65,125 295,48 332,2"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
          />
          {/* Trava Superior da Tampa */}
          <rect x="210" y="24" width="16" height="10" rx="2" fill="#000000" />

          {/* Rebaixo Interno da Tampa */}
          <polygon
            points="125,105 285,52 285,170 125,220"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="2"
          />
          {/* Placa com o Nome "VINTAMOC" */}
          <polygon
            points="135,115 265,72 265,160 135,200"
            fill="#000000"
            stroke="#000000"
            strokeWidth="2"
          />
          <g transform="rotate(-18 160 150)">
            <text
              x="146"
              y="146"
              fill="#ffffff"
              fontSize="18"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="2"
            >
              VINTAMOC
            </text>
          </g>

          {/* ========================================================
              CAMADA 2: O DISCO DE VINIL GIRATÓRIO COM BARRA INTEGRADA
              O vinil gira continuamente no sentido horário.
              A barra de progresso preenche o disco conforme carrega.
              ======================================================== */}
          <g
            style={{
              transformOrigin: '298px 286px',
              transform: `rotate(${rotationAngle}deg)`,
              willChange: 'transform'
            }}
          >
            {/* Superfície do Vinil Preto Isométrico */}
            <ellipse
              cx="298"
              cy="286"
              rx="138"
              ry="70"
              transform="rotate(-13 298 286)"
              fill="#000000"
              stroke="#000000"
              strokeWidth="2"
            />

            {/* Sulcos Concêntricos de Áudio (Linhas Brancas Sutis) */}
            <ellipse cx="298" cy="286" rx="124" ry="63" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.3" />
            <ellipse cx="298" cy="286" rx="105" ry="53" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />
            <ellipse cx="298" cy="286" rx="85" ry="43" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />
            <ellipse cx="298" cy="286" rx="65" ry="33" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />

            {/* A BARRA DE PROGRESSO INTEGRADA AO DISCO DE VINIL (0% A 100%) */}
            <ellipse
              cx="298"
              cy="286"
              rx="132"
              ry="67"
              transform="rotate(-13 298 286)"
              fill="none"
              stroke={accentColor}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${vinylPerimeter}`}
              strokeDashoffset={`${strokeDashoffset}`}
              className="transition-[stroke-dashoffset] duration-300 ease-out"
            />

            {/* Selo Central do Vinil com Furo Central e Pino */}
            <ellipse
              cx="298"
              cy="286"
              rx="38"
              ry="20"
              transform="rotate(-13 298 286)"
              fill={isFinished ? accentColor : '#ffffff'}
              stroke="#000000"
              strokeWidth="2"
              className="transition-colors duration-500"
            />
            <ellipse
              cx="298"
              cy="286"
              rx="6"
              ry="3.5"
              transform="rotate(-13 298 286)"
              fill={isFinished ? '#ffffff' : '#000000'}
            />
            <line
              x1="298"
              y1="286"
              x2="298"
              y2="274"
              stroke={isFinished ? '#ffffff' : '#000000'}
              strokeWidth="2.5"
            />
          </g>

          {/* ========================================================
              CAMADA 3: O BRAÇO FONOGRÁFICO FIXO (SOBRE O VINIL)
              Permanece firme posicionado sobre o disco que gira embaixo
              ======================================================== */}
          <g>
            {/* Bloco de Base e Pivô do Braço */}
            <polygon
              points="140,285 178,260 190,270 152,295"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="3"
            />
            <ellipse cx="165" cy="278" rx="8" ry="5" fill="#ffffff" stroke="#000000" strokeWidth="2" />

            {/* Haste Metálica do Braço Fonográfico */}
            <line x1="175" y1="272" x2="304" y2="280" stroke="#000000" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="175" y1="272" x2="304" y2="280" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            {/* Cápsula Fonográfica com a Agulha */}
            <polygon
              points="290,275 312,277 310,289 288,287"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="2.5"
            />
            {/* Agulha em Contato com os Sulcos */}
            <circle cx="304" cy="282" r="2.5" fill="#000000" />
            {/* Micro-pulso sutil no ponto de leitura quando ativo */}
            {!isFinished && (
              <circle
                cx="304"
                cy="282"
                r="6"
                stroke={accentColor}
                strokeWidth="1.5"
                fill="none"
                opacity="0.75"
                className="animate-ping"
              />
            )}
          </g>

          {/* ========================================================
              CAMADA 4: INDICADOR DISCRETO DE CONCLUSÃO (100%)
              Surge suavemente no topo ao finalizar o carregamento
              ======================================================== */}
          {showCompletionBadge && isFinished && (
            <g transform="translate(410, 95)" className="animate-in fade-in zoom-in-75 duration-400">
              {/* Badge Circular Minimalista */}
              <circle cx="0" cy="0" r="16" fill="#141210" stroke="#ffffff" strokeWidth="2" />
              {/* Ícone de Checkmark Branco */}
              <path
                d="M -6 -1 L -2 4 L 7 -5"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          )}
        </svg>
      </div>

      {/* ========================================================
          BARRA DE PROGRESSO LINEAR COMPLEMENTAR & PERCENTUAL
          ======================================================== */}
      {showProgressTrack && (
        <div className="w-full max-w-xs mt-3 space-y-1.5 font-mono">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="uppercase tracking-wider text-current opacity-70">
              {label || (isFinished ? 'Carregamento Concluído' : 'Sintonizando Disco 33 RPM...')}
            </span>
            <span
              className="font-black text-xs font-mono"
              style={{ color: isFinished ? '#141210' : accentColor }}
            >
              {isDeterminate ? `${Math.round(clampedProgress)}%` : '33 RPM'}
            </span>
          </div>

          {/* Trilho da Barra Minimalista */}
          <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden border border-[#141210]/20 relative">
            <div
              className={`h-full rounded-full transition-all duration-300 ease-out ${
                !isDeterminate ? 'w-1/3 animate-[pulse_1s_infinite]' : ''
              }`}
              style={{
                width: isDeterminate ? `${clampedProgress}%` : undefined,
                backgroundColor: accentColor
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
}
