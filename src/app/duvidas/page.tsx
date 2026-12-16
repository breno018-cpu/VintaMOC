'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
  Ruler,
  ChevronDown,
  ArrowRight,
  Zap,
  Search,
  X,
  MessageCircle,
  Mail,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  Package,
  Coins,
  CheckCircle2,
  Clock
} from 'lucide-react';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';
import { useStore } from '@/context/StoreContext';

type FaqCategory =
  | 'todas'
  | 'pedidos'
  | 'pagamentos'
  | 'envios'
  | 'produtos'
  | 'trocas';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'todas'>;
  categoryLabel: string;
  q: string;
  a: string;
  actionLabel?: string;
  actionHref?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  // PEDIDOS & COMPRA SEM LOGIN
  {
    id: 'sem-login',
    category: 'pedidos',
    categoryLabel: 'Pedidos & Conta',
    q: 'Preciso criar conta ou fazer login para comprar na VintaMOC?',
    a: 'Não! Nosso checkout é 100% Express Sem Login. Você escolhe a peça, informa apenas seu nome, e-mail, WhatsApp, CPF (para nota fiscal) e CEP de entrega — e finaliza a compra em menos de 1 minuto, sem precisar criar senha nem confirmar cadastro.'
  },
  {
    id: 'vantagem-site',
    category: 'pedidos',
    categoryLabel: 'Pedidos & Conta',
    q: 'Qual a vantagem de comprar no site oficial da VintaMOC?',
    a: 'No site oficial você tem 5% de desconto imediato no Pix ou Cripto, cupons exclusivos de primeira compra (como VINTA10), combo "Monte o Look" com 10% OFF automático, acesso antecipado a drops limitados e atendimento direto do nosso ateliê em Montes Claros - MG.'
  },
  {
    id: 'alterar-pedido',
    category: 'pedidos',
    categoryLabel: 'Pedidos & Conta',
    q: 'Consigo alterar tamanho, cor ou endereço depois de finalizar o pedido?',
    a: 'Sim, desde que o pacote ainda não tenha sido coletado pela transportadora. Basta chamar nossa equipe no WhatsApp informando o número do pedido (ex: #VNT-...) que ajustamos imediatamente antes da expedição.'
  },

  // PAGAMENTOS (PIX, CARTÃO & CRIPTO)
  {
    id: 'formas-pagamento',
    category: 'pagamentos',
    categoryLabel: 'Pagamentos',
    q: 'Quais formas de pagamento vocês aceitam?',
    a: 'Aceitamos Pix Oficial com 5% OFF e compensação instantânea, Cartão de Crédito em até 10x sem juros (Visa, Mastercard, Elo, Amex e Hipercard), Mercado Pago e pagamento direto em Criptomoedas (USDT, BTC, ETH e SOL) também com 5% OFF.'
  },
  {
    id: 'pix-desconto',
    category: 'pagamentos',
    categoryLabel: 'Pagamentos',
    q: 'Como funciona o desconto de 5% no Pix e quanto tempo leva para aprovar?',
    a: 'Ao selecionar Pix Oficial no checkout, o desconto de 5% é aplicado automaticamente no valor final. Você paga pelo app de qualquer banco brasileiro (Nubank, Itaú, Inter, Bradesco, Caixa, etc.) via QR Code ou Copia e Cola, e a confirmação ocorre em segundos.'
  },
  {
    id: 'pagamento-cripto',
    category: 'pagamentos',
    categoryLabel: 'Pagamentos',
    q: 'Como funciona o pagamento com Criptomoedas (Web3)?',
    a: 'Para quem prefere pagar direto de sua carteira Web3 (MetaMask, Phantom, Trust Wallet ou corretoras), nosso gateway nativo aceita USDT (Polygon), Bitcoin (SegWit), Ethereum e Solana com cotação congelada por 30 minutos e 5% OFF automático.'
  },
  {
    id: 'seguranca-pagamento',
    category: 'pagamentos',
    categoryLabel: 'Pagamentos',
    q: 'É seguro comprar na VintaMOC? Vocês emitem Nota Fiscal?',
    a: '100% seguro. Toda a navegação opera com criptografia SSL/TLS, não armazenamos dados do seu cartão em nossos servidores e todos os pedidos são integrados ao nosso ERP Bling para emissão de Nota Fiscal eletrônica (NF-e) e garantia total de entrega.'
  },

  // ENVIOS, FRETE & RASTREIO
  {
    id: 'prazo-envio',
    category: 'envios',
    categoryLabel: 'Envios & Rastreio',
    q: 'Qual o prazo de despacho e entrega para todo o Brasil?',
    a: 'Pedidos aprovados até as 14h em dias úteis seguem para despacho no mesmo dia. O prazo de entrega depende do seu CEP e da modalidade escolhida (Correios PAC, SEDEX ou Entrega Expressa Local para Montes Claros - MG). Você pode simular o prazo exato na página de qualquer produto ou no checkout.'
  },
  {
    id: 'frete-gratis',
    category: 'envios',
    categoryLabel: 'Envios & Rastreio',
    q: 'Como funciona o Frete Grátis na VintaMOC?',
    a: 'Compras a partir de R$ 299,00 ganham Frete Grátis automático para todo o Brasil! Também liberamos frete grátis em campanhas especiais e cupons promocionais divulgados na faixa do topo da loja.'
  },
  {
    id: 'rastrear-pedido',
    category: 'envios',
    categoryLabel: 'Envios & Rastreio',
    q: 'Como faço para acompanhar o rastreio do meu pedido?',
    a: 'Assim que o pedido é postado, você recebe o código de rastreio dos Correios por e-mail e WhatsApp. Você também pode consultar cada etapa da entrega em tempo real diretamente na nossa página de Rastreio.',
    actionLabel: 'Abrir Página de Rastreio',
    actionHref: '/rastreio'
  },

  // TAMANHOS, MODELAGEM & LAVAGEM
  {
    id: 'modelagem-boxy',
    category: 'produtos',
    categoryLabel: 'Peças & Medidas',
    q: 'Como escolher o tamanho ideal na modelagem Boxy / Oversized?',
    a: 'Nossas camisetas e moletons seguem a modelagem streetwear Boxy Cut (ombros levemente deslocados, mangas estruturadas e comprimento equilibrado). Recomendamos escolher o seu tamanho habitual para o caimento oversized autêntico. Se preferir um visual mais justo ao corpo, opte por um tamanho menor.'
  },
  {
    id: 'gramatura-tecido',
    category: 'produtos',
    categoryLabel: 'Peças & Medidas',
    q: 'O que significa a gramatura 260g/m² nas camisetas e 400g/m² nos moletons?',
    a: 'Gramatura mede o peso e a densidade da malha por metro quadrado. Camisetas comuns de fast-fashion usam 140g–160g/m² (finas e que entortam na primeira lavagem). Na VintaMOC usamos algodão penteado pesado 260g/m² com gola ribana 3cm e moletons 3 cabos 400g/m², garantindo caimento estruturado e durabilidade de anos.'
  },
  {
    id: 'cuidados-lavagem',
    category: 'produtos',
    categoryLabel: 'Peças & Medidas',
    q: 'Como lavar peças Heavyweight e Acid Wash (Estonadas) sem danificar?',
    a: 'Lave sempre do avesso em água fria ou morna (até 30°C) no ciclo suave, use sabão neutro, não utilize alvejante e seque à sombra na horizontal ou em cabide largo. Evite secadora em alta temperatura para preservar o toque encorpado e o estonado artesanal.'
  },

  // TROCAS, DEVOLUÇÕES & GARANTIA
  {
    id: 'primeira-troca',
    category: 'trocas',
    categoryLabel: 'Trocas & Garantia',
    q: 'Como funciona a Primeira Troca Grátis em até 30 dias?',
    a: 'Se o tamanho não ficar perfeito ou você quiser trocar por outra cor/modelo, você tem até 30 dias corridos após o recebimento. A primeira troca é 100% gratuita: geramos um código de logística reversa dos Correios sem nenhum custo para você.'
  },
  {
    id: 'reembolso',
    category: 'trocas',
    categoryLabel: 'Trocas & Garantia',
    q: 'Posso devolver e pedir reembolso se me arrepender da compra?',
    a: 'Sim! Conforme o Código de Defesa do Consumidor, você tem 7 dias corridos após o recebimento para devolução por arrependimento com reembolso integral (estorno imediato no Pix ou na fatura do cartão) assim que a peça retornar ao ateliê com etiqueta intacta.'
  },
  {
    id: 'garantia-defeito',
    category: 'trocas',
    categoryLabel: 'Trocas & Garantia',
    q: 'E se a peça chegar com algum defeito de fabricação?',
    a: 'Todas as peças passam por revisão manual antes do envio, mas caso encontre qualquer defeito em costura, estampa ou tecido, substituímos imediatamente sem custo algum de frete. Basta enviar uma foto no nosso WhatsApp de suporte.'
  }
];

const CATEGORIES: { id: FaqCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'todas', label: 'Todas', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'pedidos', label: 'Pedidos & Conta', icon: <Package className="w-3.5 h-3.5" /> },
  { id: 'pagamentos', label: 'Pagamentos & Pix', icon: <CreditCard className="w-3.5 h-3.5" /> },
  { id: 'envios', label: 'Envios & Rastreio', icon: <Truck className="w-3.5 h-3.5" /> },
  { id: 'produtos', label: 'Medidas & Tecidos', icon: <Ruler className="w-3.5 h-3.5" /> },
  { id: 'trocas', label: 'Trocas & Garantia', icon: <RotateCcw className="w-3.5 h-3.5" /> }
];

const QUICK_SEARCH_TAGS = ['Sem login', 'Pix', 'Cripto', 'Frete grátis', 'Boxy', 'Troca', 'Lavagem'];

export default function DuvidasPage() {
  const { storeSettings, products } = useStore();
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['sem-login', 'formas-pagamento']);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, 'yes' | 'no'>>({});

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'todas' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setOpenIds(filteredFaqs.map((f) => f.id));
  const collapseAll = () => setOpenIds([]);

  const whatsappDigits = (storeSettings?.whatsappNumber || '5538998745210').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Olá equipe VintaMOC! Estava na Central de Ajuda e gostaria de tirar uma dúvida.'
  )}`;
  const supportEmail = storeSettings?.supportEmail || 'atendimento@vintamoc.com.br';

  return (
    <div className="min-h-screen bg-[#EDE6DA] text-[#141210] flex flex-col justify-between font-sans">
      <VintaMocHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-7">
        {/* Breadcrumb */}
        <div className="text-[11px] font-mono text-[#141210]/70 flex items-center gap-1.5 uppercase">
          <Link href="/" className="hover:text-[#C8570F] font-bold text-[#141210] transition-colors">
            VintaMOC
          </Link>
          <span>/</span>
          <strong className="text-[#C8570F]">Central de Ajuda & FAQ</strong>
        </div>

        {/* Hero + Instant Search Bar */}
        <section className="bg-[#141210] text-[#EDE6DA] p-6 sm:p-10 rounded-xl border border-[#2D2A26] shadow-xl space-y-5 relative overflow-hidden">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C8570F]/20 border border-[#C8570F]/40 text-[#C8570F] text-[10px] font-mono font-bold uppercase tracking-widest rounded-full">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Central de Ajuda Oficial // VintaMOC</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
              Como podemos ajudar você hoje?
            </h1>
            <p className="text-xs sm:text-sm text-[#B5AA9C] leading-relaxed">
              Respostas diretas sobre compras sem login, Pix com 5% OFF, pagamentos Web3, entregas pelos Correios, medidas Heavyweight e trocas grátis.
            </p>
          </div>

          {/* Live Search Input */}
          <div className="space-y-3 max-w-2xl">
            <div className="relative">
              <Search className="w-4 h-4 text-[#A89F82] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Digite sua dúvida (ex: frete grátis, tamanho boxy, pix, troca)..."
                className="w-full bg-[#1C1A18] border border-[#3A3632] focus:border-[#C8570F] text-[#EDE6DA] placeholder:text-[#8C8477] text-xs sm:text-sm pl-11 pr-10 py-3.5 rounded-lg focus:outline-none font-mono transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A89F82] hover:text-white cursor-pointer"
                  aria-label="Limpar busca"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Search Chips */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
              <span className="text-[#8C8477] uppercase mr-1">Populares:</span>
              {QUICK_SEARCH_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSearchQuery(tag)}
                  className="px-2.5 py-1 bg-[#1C1A18] hover:bg-[#C8570F] text-[#B5AA9C] hover:text-white border border-[#2D2A26] rounded-full transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Key Pillars Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
          <div className="bg-white p-4 border border-[#B5AA9C]/40 rounded-lg shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#141210]">
              <Zap className="w-4 h-4 text-[#C8570F]" />
              <span>SEM LOGIN</span>
            </div>
            <p className="text-[11px] text-[#141210]/70 font-sans leading-snug">
              Checkout express em menos de 1 minuto sem precisar criar conta.
            </p>
          </div>

          <div className="bg-white p-4 border border-[#B5AA9C]/40 rounded-lg shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#141210]">
              <Coins className="w-4 h-4 text-[#C8570F]" />
              <span>5% OFF PIX / CRIPTO</span>
            </div>
            <p className="text-[11px] text-[#141210]/70 font-sans leading-snug">
              Desconto automático no Pix e Cripto ou até 10x sem juros no cartão.
            </p>
          </div>

          <div className="bg-white p-4 border border-[#B5AA9C]/40 rounded-lg shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#141210]">
              <Truck className="w-4 h-4 text-[#C8570F]" />
              <span>ENVIO TODO BRASIL</span>
            </div>
            <p className="text-[11px] text-[#141210]/70 font-sans leading-snug">
              Correios PAC/SEDEX rastreado e Frete Grátis acima de R$ {storeSettings?.freeShippingThreshold || 299}.
            </p>
          </div>

          <div className="bg-white p-4 border border-[#B5AA9C]/40 rounded-lg shadow-2xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#141210]">
              <RotateCcw className="w-4 h-4 text-[#C8570F]" />
              <span>1ª TROCA GRÁTIS</span>
            </div>
            <p className="text-[11px] text-[#141210]/70 font-sans leading-snug">
              30 dias corridos para trocar tamanho ou cor com frete reverso grátis.
            </p>
          </div>
        </section>

        {/* Category Filter Tabs + Expand/Collapse Controls */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              {CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'todas'
                    ? FAQ_ITEMS.length
                    : FAQ_ITEMS.filter((i) => i.category === cat.id).length;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-full font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-sm'
                        : 'bg-white text-[#141210]/80 border-[#B5AA9C]/50 hover:border-[#C8570F] hover:text-[#141210]'
                    }`}
                  >
                    <span className={active ? 'text-[#C8570F]' : 'text-[#A89F82]'}>{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        active ? 'bg-[#C8570F] text-white' : 'bg-[#EDE6DA] text-[#141210]/70'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px] uppercase shrink-0">
              <button
                type="button"
                onClick={expandAll}
                className="px-2.5 py-1.5 bg-white hover:bg-[#141210] hover:text-[#EDE6DA] border border-[#B5AA9C]/50 rounded-md font-bold transition-colors cursor-pointer"
              >
                Expandir Todas
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-2.5 py-1.5 bg-white hover:bg-[#141210] hover:text-[#EDE6DA] border border-[#B5AA9C]/50 rounded-md font-bold transition-colors cursor-pointer"
              >
                Recolher
              </button>
            </div>
          </div>

          {/* FAQ Accordion Container */}
          <div className="bg-white border border-[#B5AA9C]/40 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-[#faf8f4] border-b border-[#B5AA9C]/30 flex items-center justify-between font-mono">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#141210]">
                {searchQuery
                  ? `Resultados para "${searchQuery}" (${filteredFaqs.length})`
                  : `Perguntas Frequentes (${filteredFaqs.length})`}
              </h2>
              <span className="text-[10px] text-[#A89F82] uppercase font-bold hidden sm:inline">
                Clique na pergunta para ver a resposta
              </span>
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="p-10 text-center space-y-3">
                <p className="text-sm font-bold text-[#141210]">
                  Nenhuma resposta encontrada para &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="text-xs text-[#141210]/70">
                  Tente outro termo ou fale diretamente com nossa equipe pelo WhatsApp abaixo.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('todas');
                  }}
                  className="px-4 py-2 bg-[#141210] text-[#EDE6DA] text-xs font-mono font-bold uppercase rounded-md cursor-pointer"
                >
                  Mostrar Todas as Perguntas
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#B5AA9C]/25">
                {filteredFaqs.map((faq) => {
                  const isOpen = openIds.includes(faq.id);
                  const vote = helpfulVotes[faq.id];

                  return (
                    <div key={faq.id} className="px-5 sm:px-6 py-4 transition-colors hover:bg-[#faf8f4]/60">
                      <button
                        type="button"
                        onClick={() => toggleItem(faq.id)}
                        aria-expanded={isOpen}
                        className="flex items-start sm:items-center justify-between w-full text-left gap-4 cursor-pointer"
                      >
                        <div className="space-y-1">
                          <span className="inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EDE6DA] text-[#141210]/80">
                            {faq.categoryLabel}
                          </span>
                          <h3 className="font-bold text-sm sm:text-[15px] text-[#141210] leading-snug">
                            {faq.q}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 flex-shrink-0 mt-1 sm:mt-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#C8570F]' : 'text-[#A89F82]'
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-3.5 pt-3 border-t border-[#B5AA9C]/20 space-y-4 text-xs sm:text-sm text-[#141210]/80 leading-relaxed">
                          <p>{faq.a}</p>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                            {faq.actionHref && faq.actionLabel ? (
                              <Link
                                href={faq.actionHref}
                                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#C8570F] hover:underline"
                              >
                                <span>{faq.actionLabel}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            ) : (
                              <span />
                            )}

                            {/* Helpful Feedback Widget */}
                            <div className="flex items-center gap-2 font-mono text-[10px] text-[#141210]/60">
                              {vote ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Obrigado pelo seu feedback!
                                </span>
                              ) : (
                                <>
                                  <span>Esta resposta ajudou?</span>
                                  <button
                                    type="button"
                                    onClick={() => setHelpfulVotes((v) => ({ ...v, [faq.id]: 'yes' }))}
                                    className="px-2 py-1 bg-[#EDE6DA]/70 hover:bg-emerald-100 text-[#141210] rounded inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  >
                                    <ThumbsUp className="w-3 h-3" /> Sim
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setHelpfulVotes((v) => ({ ...v, [faq.id]: 'no' }))}
                                    className="px-2 py-1 bg-[#EDE6DA]/70 hover:bg-red-100 text-[#141210] rounded inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  >
                                    <ThumbsDown className="w-3 h-3" /> Não
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Human Support Card (WhatsApp + Email + Hours) */}
        <section className="bg-[#141210] text-[#EDE6DA] rounded-xl p-6 sm:p-8 border border-[#2D2A26] shadow-lg grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C8570F] block">
              ATENDIMENTO HUMANO // DIRETO DO ATELIÊ
            </span>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              Ainda ficou com alguma dúvida?
            </h2>
            <p className="text-xs sm:text-sm text-[#B5AA9C] leading-relaxed">
              Nossa equipe em Montes Claros - MG responde rapidamente para ajudar com medidas, pedidos, trocas ou compras no atacado.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#A89F82] pt-1">
              <Clock className="w-3.5 h-3.5 text-[#C8570F]" />
              <span>Seg a Sex: 09h às 18h &bull; Sáb: 09h às 13h</span>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-2.5 font-mono text-xs">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chamar no WhatsApp</span>
            </a>

            <a
              href={`mailto:${supportEmail}`}
              className="w-full py-3 px-5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#3A3632] text-[#EDE6DA] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C8570F]" />
              <span className="truncate">{supportEmail}</span>
            </a>

            <Link
              href="/"
              className="w-full py-2.5 px-5 text-center text-[#B5AA9C] hover:text-white text-[11px] uppercase inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Voltar ao Catálogo ({products.length} peças)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      <TacoBottomFooter />
      <CartDrawer />
    </div>
  );
}
