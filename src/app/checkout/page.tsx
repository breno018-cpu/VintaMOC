'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  QrCode,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Truck,
  Zap,
  ShoppingBag,
  Lock,
  Plus,
  Trash2,
  Clock,
  Tag,
  AlertCircle,
  Loader2,
  ExternalLink,
  Printer,
  Coins,
  Wallet,
  Globe,
  RefreshCw
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { Order, CryptoCurrency, CryptoInvoice, PixCryptoSettlement } from '@/types';
import { CorreiosShippingOption } from '@/services/correiosService';
import { CRYPTO_NETWORKS } from '@/services/cryptoPaymentService';

// Formatters & Masks
function formatCpf(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

function formatCep(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

function formatPhone(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function formatCardNumber(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})/g, '$1 ').trim();
}

function formatExpiry(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    shippingCost,
    discountAmount,
    total,
    clearCart,
    coupon,
    discountRate,
    applyCoupon,
    addToCart,
    removeFromCart,
    updateQuantity,
    appliedCep,
    setAppliedCep,
    customShippingCost,
    setCustomShippingCost,
    selectedShippingService,
    setSelectedShippingService,
    estimatedWeightKg,
    amountNeededForFreeShipping
  } = useCart();

  const { addOrder, updateOrderStatus, updateOrder, products } = useStore();

  // Multi-step progress (1: Sacola, 2: Entrega Correios, 3: Pagamento, 4: Conclusão)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Stock Reservation 15-minute countdown
  const [timeLeft, setTimeLeft] = useState<number>(14 * 60 + 59);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTimer = useMemo(() => {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }, [timeLeft]);

  // Order Bump product (Meias Vintage 3 Pares)
  const bumpProduct = products.find((p) => p.id === 'vm-018') || {
    id: 'vm-018',
    slug: 'meia-vintage-cano-alto',
    name: 'Kit 3 Pares Meia Cano Alto Heavy Ribbed Vintage',
    category: 'acessorios' as const,
    price: 29.90,
    originalPrice: 49.90,
    rating: 4.9,
    reviewsCount: 38,
    images: ['https://images.unsplash.com/photo-1582966772680-860e372bb558?w=800&auto=format&fit=crop&q=80'],
    sizes: ['ÚNICO' as any],
    colors: [{ name: 'Mix 3 Cores', hex: '#cfbea9' }],
    description: 'Meia cano alto pesada em algodão canelado.',
    details: ['Algodão 85%', 'Cano alto canelado'],
    material: 'Algodão Penteado',
    inStock: true,
    stockQuantity: 50
  };

  const isBumpInCart = items.some((item) => item.product.id === bumpProduct.id);

  const toggleBumpProduct = () => {
    if (isBumpInCart) {
      removeFromCart(bumpProduct.id, 'ÚNICO', bumpProduct.colors[0]?.name || 'Mix 3 Cores');
    } else {
      addToCart(bumpProduct as any, 'ÚNICO', bumpProduct.colors[0]?.name || 'Mix 3 Cores', 1, false);
    }
  };

  // Form State (Guest Checkout - 100% sem necessidade de login ou senha)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    cep: appliedCep || '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: 'MG'
  });

  // Carregar dados salvos anteriormente no navegador (auto-preenchimento sem senha)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('vintamoc_guest_customer');
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData((prev) => ({
          ...prev,
          ...parsed,
          cep: appliedCep || parsed.cep || prev.cep
        }));
      }
    } catch {
      // ignore
    }
  }, []);

  // Salvar automaticamente para que compras futuras sejam em 1 clique
  useEffect(() => {
    if (formData.name || formData.email || formData.phone || formData.cpf) {
      try {
        localStorage.setItem('vintamoc_guest_customer', JSON.stringify(formData));
      } catch {
        // ignore
      }
    }
  }, [formData]);

  const handleQuickDemoFill = () => {
    const demoData = {
      name: 'Gabriel Siqueira Rocha',
      email: 'gabriel.siqueira@email.com',
      phone: '(38) 99874-5210',
      cpf: '123.456.789-00',
      cep: '39400-000',
      street: 'Rua Dr. Veloso',
      number: '480',
      complement: 'Apto 302',
      neighborhood: 'Centro',
      city: 'Montes Claros',
      state: 'MG'
    };
    setFormData(demoData);
    setAppliedCep('39400-000');
    setFormErrors({});
    fetchShippingRates('39400000');
  };

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Shipping State from API
  const [shippingOptions, setShippingOptions] = useState<CorreiosShippingOption[]>([]);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);

  // Coupon State
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'mercadocredito' | 'whatsapp' | 'crypto'>('pix');
  const [cardData, setCardData] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
    installments: '1'
  });

  // Native Crypto Gateway State
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency>('USDT');
  const [cryptoRates, setCryptoRates] = useState<Record<CryptoCurrency, number>>({
    USDT: 5.82,
    BTC: 540000.0,
    ETH: 19500.0,
    SOL: 1120.0
  });
  const [cryptoInvoice, setCryptoInvoice] = useState<CryptoInvoice | null>(null);
  const [isCheckingCrypto, setIsCheckingCrypto] = useState(false);
  const [cryptoCheckFeedback, setCryptoCheckFeedback] = useState<string | null>(null);
  const [copiedCryptoAddress, setCopiedCryptoAddress] = useState(false);
  const [copiedCryptoAmount, setCopiedCryptoAmount] = useState(false);
  const [customTxHashInput, setCustomTxHashInput] = useState('');

  // Carrega cotações cripto em tempo real
  useEffect(() => {
    fetch('/api/crypto/cotacao')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.rates) {
          setCryptoRates(data.rates);
        }
      })
      .catch(() => {});
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);
  const [pixQrDataUrl, setPixQrDataUrl] = useState<string>('');

  // Pix -> Crypto Auto-Settlement State (Cliente paga em R$ via PIX -> Empresa recebe em Cripto)
  const [pixSettlement, setPixSettlement] = useState<PixCryptoSettlement | null>(null);
  const [isSettlingPix, setIsSettlingPix] = useState(false);
  const [pixSettlementFeedback, setPixSettlementFeedback] = useState<string | null>(null);

  // Fetch Correios Rates whenever CEP changes and is 8 digits
  const fetchShippingRates = async (cepToQuery: string) => {
    const clean = cepToQuery.replace(/\D/g, '');
    if (clean.length !== 8) return;

    setIsCalculatingShipping(true);
    setShippingError(null);

    try {
      const res = await fetch('/api/correios/calcular-frete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cepDestino: clean,
          valorTotal: subtotal,
          pesoKg: estimatedWeightKg,
          items: items.map((i) => ({ category: i.product.category, quantity: i.quantity }))
        })
      });

      const data = await res.json();

      if (data.success && data.options && data.options.length > 0) {
        setShippingOptions(data.options);

        // Autofill address fields if returned
        if (data.address) {
          setFormData((prev) => ({
            ...prev,
            street: data.address.street || prev.street,
            neighborhood: data.address.neighborhood || prev.neighborhood,
            city: data.address.city || prev.city,
            state: data.address.state || prev.state
          }));
        }

        // Auto-select PAC or local express if available
        const defaultOpt = data.options.find((o: CorreiosShippingOption) => o.freeShipping) || data.options[0];
        if (defaultOpt) {
          setCustomShippingCost(defaultOpt.price);
          setSelectedShippingService(defaultOpt.serviceId);
        }
      } else {
        setShippingError('Não foi possível calcular o frete com este CEP.');
      }
    } catch (err) {
      console.error(err);
      setShippingError('Erro ao consultar os Correios.');
    } finally {
      setIsCalculatingShipping(false);
    }
  };

  // Trigger CEP search
  const handleCepInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCep(e.target.value);
    setFormData((prev) => ({ ...prev, cep: formatted }));
    setAppliedCep(formatted);

    const clean = formatted.replace(/\D/g, '');
    if (clean.length === 8) {
      fetchShippingRates(clean);
    }
  };

  useEffect(() => {
    if (appliedCep && appliedCep.replace(/\D/g, '').length === 8 && shippingOptions.length === 0) {
      fetchShippingRates(appliedCep);
    }
  }, [appliedCep]);

  // Handle Coupon Apply
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponFeedback({ type: 'success', message: res.message });
      setCouponInput('');
    } else {
      setCouponFeedback({ type: 'error', message: res.message });
    }
  };

  // Dynamic calculations (Pix & Cripto possuem 5% OFF à vista)
  const pixDiscount = paymentMethod === 'pix' ? (subtotal - discountAmount) * 0.05 : 0;
  const cryptoDiscount = paymentMethod === 'crypto' ? (subtotal - discountAmount) * 0.05 : 0;
  const finalTotal = Math.max(0, total - pixDiscount - cryptoDiscount);

  // Quantidade calculada em Criptomoeda com 5% OFF
  const estimatedCryptoAmount = useMemo(() => {
    const rate = cryptoRates[selectedCrypto] || 1;
    const decimals = CRYPTO_NETWORKS[selectedCrypto]?.decimals || 2;
    const amount = finalTotal / rate;
    return Number(amount.toFixed(decimals));
  }, [finalTotal, cryptoRates, selectedCrypto]);

  // Generate genuine EMV-compliant simulated Pix key
  const pixKeySimulated = useMemo(() => {
    const amountStr = finalTotal.toFixed(2);
    return `00020126580014br.gov.bcb.pix0136financeiro@vintamoc.com.br520400005303986540${amountStr}5802BR5920VINTAMOC CONFECCAO E6009MONTES CLAROS62070503***6304`;
  }, [finalTotal]);

  // Generate QR Code with qrcode library
  useEffect(() => {
    if (pixKeySimulated) {
      QRCode.toDataURL(pixKeySimulated, {
        width: 320,
        margin: 1,
        color: {
          dark: '#141210',
          light: '#EDE6DA'
        }
      })
        .then((url) => setPixQrDataUrl(url))
        .catch((err) => console.error('QR Code error:', err));
    }
  }, [pixKeySimulated]);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixSettlement?.pixBrCode || pixKeySimulated);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  // Validation before going from Step 2 to Step 3
  const validateStep2 = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Nome completo é obrigatório';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'E-mail válido é obrigatório';
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) errors.phone = 'Telefone/WhatsApp é obrigatório';
    if (!formData.cpf.trim() || formData.cpf.replace(/\D/g, '').length !== 11) errors.cpf = 'CPF válido (11 dígitos) é obrigatório';
    if (!formData.cep.trim() || formData.cep.replace(/\D/g, '').length !== 8) errors.cep = 'CEP válido é obrigatório';
    if (!formData.street.trim()) errors.street = 'Endereço/Rua é obrigatório';
    if (!formData.number.trim()) errors.number = 'Número é obrigatório';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateStep2()) {
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Final submit order
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }

    setIsSubmitting(true);

    try {
      const orderNumber = Math.floor(100000 + Math.random() * 900000);
      const trackingCode = `SL${Math.floor(100000000 + Math.random() * 900000000)}BR`;
      const orderId = `VNT-${orderNumber}-BR`;

      let generatedCryptoInvoice: CryptoInvoice | null = null;
      let generatedPixSettlement: PixCryptoSettlement | null = null;

      if (paymentMethod === 'pix') {
        const res = await fetch('/api/pix-crypto/gerar-pix', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            amountBrl: finalTotal
          })
        });
        const data = await res.json();
        if (data.success && data.settlement) {
          generatedPixSettlement = data.settlement;
          setPixSettlement(data.settlement);
        }
      } else if (paymentMethod === 'crypto') {
        const res = await fetch('/api/crypto/gerar-cobranca', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            amountBrl: finalTotal,
            currency: selectedCrypto
          })
        });
        const data = await res.json();
        if (data.success && data.invoice) {
          generatedCryptoInvoice = data.invoice;
          setCryptoInvoice(data.invoice);
        }
      }

      const newOrder: Order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        customerCpf: formData.cpf,
        shippingAddress: {
          cep: formData.cep,
          street: formData.street,
          number: formData.number,
          complement: formData.complement,
          neighborhood: formData.neighborhood,
          city: formData.city,
          state: formData.state
        },
        items: items.map((i) => ({
          productId: i.product.id,
          productName: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          size: i.selectedSize,
          color: i.selectedColor,
          image: i.product.images[0] || '',
          sku: i.product.sku || i.product.id.toUpperCase()
        })),
        subtotal,
        shippingCost,
        discount: discountAmount + pixDiscount + cryptoDiscount,
        total: finalTotal,
        paymentMethod: paymentMethod as any,
        status: (paymentMethod === 'pix' || paymentMethod === 'crypto') ? 'pendente' : 'pago',
        trackingCode,
        cryptoDetails: generatedCryptoInvoice ? {
          currency: generatedCryptoInvoice.currency,
          network: generatedCryptoInvoice.network,
          amountCrypto: generatedCryptoInvoice.amountCrypto,
          amountBrl: generatedCryptoInvoice.amountBrl,
          exchangeRateBrl: generatedCryptoInvoice.exchangeRateBrl,
          walletAddress: generatedCryptoInvoice.merchantWallet,
          blockchainStatus: 'pendente',
          invoiceId: generatedCryptoInvoice.invoiceId
        } : undefined,
        pixCryptoSettlement: generatedPixSettlement || undefined
      };

      addOrder(newOrder);
      setCompletedOrder(newOrder);
      setCurrentStep(4);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Liquidação Automática: Cliente paga PIX (R$) -> API converte em Cripto -> Carteira da Empresa
  const handleSimulatePixPaymentAndConvert = async () => {
    if (!completedOrder) return;
    setIsSettlingPix(true);
    setPixSettlementFeedback(null);
    try {
      const res = await fetch('/api/pix-crypto/liquidar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settlementId: pixSettlement?.settlementId || completedOrder.pixCryptoSettlement?.settlementId,
          orderId: completedOrder.id,
          amountBrl: completedOrder.total
        })
      });
      const data = await res.json();
      if (data.success && data.settlement) {
        setPixSettlement(data.settlement);
        setPixSettlementFeedback(data.message);
        updateOrder(completedOrder.id, {
          status: 'pago',
          pixCryptoSettlement: data.settlement
        });
        setCompletedOrder({
          ...completedOrder,
          status: 'pago',
          pixCryptoSettlement: data.settlement
        });
      } else {
        setPixSettlementFeedback(data.error || 'Erro ao liquidar o pagamento PIX.');
      }
    } catch {
      setPixSettlementFeedback('Erro de conexão com a API de liquidação Pix -> Cripto.');
    } finally {
      setIsSettlingPix(false);
    }
  };

  // Verificação de Pagamento Cripto na Blockchain
  const handleVerifyCryptoPayment = async (simulate = false) => {
    if (!cryptoInvoice) return;
    setIsCheckingCrypto(true);
    setCryptoCheckFeedback(null);

    try {
      const res = await fetch('/api/crypto/verificar-pagamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceId: cryptoInvoice.invoiceId,
          action: simulate ? 'simulate' : 'confirm',
          txHash: customTxHashInput.trim() || undefined
        })
      });
      const data = await res.json();

      if (data.success && data.invoice) {
        setCryptoInvoice(data.invoice);
        setCryptoCheckFeedback(data.message || 'Pagamento confirmado com sucesso na Blockchain!');
        if (completedOrder) {
          updateOrderStatus(completedOrder.id, 'pago');
          setCompletedOrder({
            ...completedOrder,
            status: 'pago',
            cryptoDetails: {
              ...completedOrder.cryptoDetails!,
              blockchainStatus: 'confirmado',
              txHash: data.invoice.txHash,
              confirmedAt: data.invoice.confirmedAt
            }
          });
        }
      } else {
        setCryptoCheckFeedback(data.message || 'Transação ainda não localizada na blockchain.');
      }
    } catch {
      setCryptoCheckFeedback('Erro ao conectar ao nó da rede blockchain.');
    } finally {
      setIsCheckingCrypto(false);
    }
  };

  // Installment calculations for Credit Card
  const installmentOptions = useMemo(() => {
    const list = [];
    for (let i = 1; i <= 10; i++) {
      const installmentValue = (finalTotal / i).toFixed(2).replace('.', ',');
      list.push({
        times: i,
        label: `${i}x de R$ ${installmentValue} sem juros`
      });
    }
    return list;
  }, [finalTotal]);

  // ============================================================================
  // RENDER: STEP 4 - CONFIRMAÇÃO & COMPROVANTE OFICIAL
  // ============================================================================
  if (completedOrder) {
    const trackingUrl = `/rastreio?codigo=${completedOrder.id}`;
    const whatsappOrderMsg = encodeURIComponent(
      `Olá equipe VintaMOC! Fiz o pedido ${completedOrder.id} no valor de R$ ${completedOrder.total.toFixed(2).replace('.', ',')} em nome de ${completedOrder.customerName}. Gostaria de acompanhar o status de envio!`
    );

    return (
      <div className="min-h-screen bg-[#EDE6DA] text-[#141210] py-10 px-4 sm:px-6 font-sans">
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Header Card */}
          <div className="bg-white border border-[#B5AA9C]/40 p-6 sm:p-10 shadow-xl rounded-2xl text-center space-y-4">
            <div className="w-16 h-16 bg-[#141210] text-[#EDE6DA] flex items-center justify-center mx-auto rounded-full shadow-md">
              <CheckCircle2 className="w-8 h-8 text-[#C8570F]" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A89F82]">
                PEDIDO CONFIRMADO // ATELIÊ VINTAMOC OFICIAL
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-[#141210] uppercase tracking-tight">
                Obrigado pelo seu pedido!
              </h1>
              <p className="text-xs sm:text-sm text-[#141210]/70 max-w-lg mx-auto">
                Seu pedido <strong className="font-mono text-[#141210]">#{completedOrder.id}</strong> foi registrado com sucesso. Enviamos a confirmação detalhada para <strong>{completedOrder.customerEmail}</strong>.
              </p>
            </div>

            {/* Pix Payment Box if Pix (Dinheiro Real R$ -> Auto-Swap Cripto -> Carteira Empresa) */}
            {completedOrder.paymentMethod === 'pix' && (
              <div className="bg-[#141210] text-[#EDE6DA] p-6 rounded-xl border border-[#B5AA9C]/30 space-y-5 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#B5AA9C]/20 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
                    <QrCode className="w-4 h-4 text-[#C8570F]" />
                    <span>Pagamento Instantâneo via Pix Oficial (R$)</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 bg-[#C8570F] text-[#EDE6DA] text-[10px] font-mono font-bold uppercase rounded-full">
                      5% OFF Aplicado
                    </span>
                    <span className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full ${
                      completedOrder.status === 'pago' || pixSettlement?.stage === 'liquidado'
                        ? 'bg-emerald-950/80 border border-emerald-600 text-emerald-300'
                        : 'bg-amber-950/80 border border-amber-600 text-amber-300'
                    }`}>
                      {completedOrder.status === 'pago' || pixSettlement?.stage === 'liquidado'
                        ? 'Pix Pago & Liquidado em Cripto'
                        : 'Aguardando Pagamento Pix'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* QR Code Container */}
                  <div className="bg-white p-3 rounded-xl border border-[#B5AA9C]/40 flex flex-col items-center justify-center flex-shrink-0 shadow-md">
                    {(pixSettlement?.pixQrCodeUrl || pixQrDataUrl) ? (
                      <Image
                        src={pixSettlement?.pixQrCodeUrl || pixQrDataUrl}
                        alt="QR Code Pix"
                        width={180}
                        height={180}
                        className="rounded-lg"
                        unoptimized
                      />
                    ) : (
                      <div className="w-44 h-44 flex items-center justify-center text-xs font-mono text-neutral-500">
                        <Loader2 className="w-6 h-6 animate-spin" />
                      </div>
                    )}
                    <span className="text-[10px] font-mono font-bold text-[#141210] uppercase mt-2">
                      Pague R$ {completedOrder.total.toFixed(2).replace('.', ',')} no seu banco
                    </span>
                  </div>

                  {/* Pix Copia e Cola */}
                  <div className="flex-1 space-y-3 w-full text-xs">
                    <p className="text-[#EDE6DA]/90">
                      Pague normalmente em <strong>Reais (R$)</strong> usando o app de qualquer banco brasileiro (Nubank, Itaú, Inter, Bradesco, Caixa, etc.):
                    </p>
                    <div className="space-y-2">
                      <textarea
                        readOnly
                        rows={3}
                        value={pixSettlement?.pixBrCode || pixKeySimulated}
                        className="w-full bg-[#1c1815] border border-[#B5AA9C]/40 text-xs text-[#EDE6DA] font-mono p-3 rounded-lg focus:outline-none resize-none select-all"
                      />
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          type="button"
                          onClick={handleCopyPix}
                          className="flex-1 py-3 bg-[#C8570F] hover:bg-[#D96516] text-[#EDE6DA] text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                        >
                          {copiedPix ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Código Pix Copiado!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copiar Pix Copia e Cola</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleSimulatePixPaymentAndConvert}
                          disabled={isSettlingPix || completedOrder.status === 'pago'}
                          className="py-3 px-4 bg-emerald-900/70 hover:bg-emerald-800 border border-emerald-600 text-emerald-200 text-[11px] font-bold font-mono uppercase rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          title="Simula o pagamento do Pix em R$ e dispara a conversão automática para Cripto na carteira da empresa"
                        >
                          {isSettlingPix ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Zap className="w-4 h-4 text-emerald-400" />
                          )}
                          <span>
                            {completedOrder.status === 'pago'
                              ? 'Pix Liquidado'
                              : 'Simular Pagamento Pix -> Cripto'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Pipeline de Liquidação Automática Pix (R$) -> Cripto (Empresa) */}
                    {pixSettlement && (
                      <div className="mt-3 p-3.5 bg-[#1C1A18] border border-[#2D2A26] rounded-lg space-y-2.5 font-mono text-[11px]">
                        <div className="flex items-center justify-between text-[#A89F82]">
                          <span className="uppercase font-bold flex items-center gap-1.5">
                            <Coins className="w-3.5 h-3.5 text-[#C8570F]" />
                            Liquidação Automática (Pix R$ &rarr; {pixSettlement.targetCurrency})
                          </span>
                          <span className={pixSettlement.stage === 'liquidado' ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                            {pixSettlement.stage === 'liquidado' ? 'Concluído On-Chain' : 'Pronto p/ Conversão'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px]">
                          <div className={`p-2 rounded border ${pixSettlement.stage === 'liquidado' ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200' : 'bg-[#141210] border-[#2D2A26] text-[#B5AA9C]'}`}>
                            <span className="block font-bold">1. Pix Recebido</span>
                            <span>R$ {pixSettlement.amountBrl.toFixed(2).replace('.', ',')}</span>
                          </div>
                          <div className={`p-2 rounded border ${pixSettlement.stage === 'liquidado' ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200' : 'bg-[#141210] border-[#2D2A26] text-[#B5AA9C]'}`}>
                            <span className="block font-bold">2. Auto-Swap Cripto</span>
                            <span>{pixSettlement.netAmountCrypto} {pixSettlement.targetCurrency}</span>
                          </div>
                          <div className={`p-2 rounded border ${pixSettlement.stage === 'liquidado' ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200' : 'bg-[#141210] border-[#2D2A26] text-[#B5AA9C]'}`}>
                            <span className="block font-bold">3. Carteira Empresa</span>
                            <span className="truncate block">{pixSettlement.merchantWallet.slice(0, 12)}...</span>
                          </div>
                        </div>

                        {pixSettlementFeedback && (
                          <div className="p-2 bg-emerald-950/50 border border-emerald-700/60 text-emerald-300 rounded flex items-center gap-2 text-[11px]">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{pixSettlementFeedback}</span>
                          </div>
                        )}

                        {pixSettlement.pixEndToEndId && (
                          <div className="text-[10px] text-[#B5AA9C] space-y-0.5 pt-1 border-t border-[#2D2A26]">
                            <div>E2EID (BACEN): <span className="text-[#EDE6DA]">{pixSettlement.pixEndToEndId}</span></div>
                            <div>TxHash ({pixSettlement.targetNetwork}): <span className="text-emerald-400 break-all">{pixSettlement.txHash}</span></div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Crypto Payment Box if Crypto */}
            {completedOrder.paymentMethod === 'crypto' && (
              <div className="bg-[#141210] text-[#EDE6DA] p-6 rounded-xl border border-[#C8570F]/50 space-y-5 text-left shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2D2A26] pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
                    <Coins className="w-4 h-4 text-[#C8570F]" />
                    <span>Gateway Cripto Nativo // Pagamento On-Chain</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#C8570F] text-white text-[10px] font-mono font-bold uppercase rounded-full">
                      5% OFF Aplicado
                    </span>
                    <span className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full ${
                      completedOrder.status === 'pago' || cryptoInvoice?.status === 'confirmado'
                        ? 'bg-emerald-950/80 border border-emerald-600 text-emerald-300'
                        : 'bg-amber-950/80 border border-amber-600 text-amber-300'
                    }`}>
                      {completedOrder.status === 'pago' || cryptoInvoice?.status === 'confirmado'
                        ? 'Confirmado na Blockchain'
                        : 'Aguardando Depósito'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* QR Code Container */}
                  <div className="bg-white p-3 rounded-xl border border-[#B5AA9C]/40 flex flex-col items-center justify-center flex-shrink-0 shadow-md">
                    {cryptoInvoice?.qrCodeUrl ? (
                      <Image
                        src={cryptoInvoice.qrCodeUrl}
                        alt="QR Code Cripto"
                        width={180}
                        height={180}
                        className="rounded-lg"
                        unoptimized
                      />
                    ) : (
                      <div className="w-44 h-44 flex flex-col items-center justify-center text-xs font-mono text-neutral-500 gap-2">
                        <QrCode className="w-10 h-10 text-neutral-400" />
                        <span>Carregando QR Code...</span>
                      </div>
                    )}
                    <span className="text-[10px] font-mono font-bold text-[#141210] uppercase mt-2">
                      Aponte sua carteira Web3
                    </span>
                  </div>

                  {/* Crypto Details & Actions */}
                  <div className="flex-1 space-y-3.5 w-full text-xs">
                    {/* Amount */}
                    <div className="p-3 bg-[#1C1A18] border border-[#2D2A26] rounded-lg flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#B5AA9C] font-mono block uppercase">Valor Exato a Transferir:</span>
                        <div className="text-lg font-bold text-[#C8570F] font-mono">
                          {cryptoInvoice?.amountCrypto || completedOrder.cryptoDetails?.amountCrypto}{' '}
                          <span className="text-sm text-[#EDE6DA]">{cryptoInvoice?.currency || completedOrder.cryptoDetails?.currency}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const val = String(cryptoInvoice?.amountCrypto || completedOrder.cryptoDetails?.amountCrypto);
                          navigator.clipboard.writeText(val);
                          setCopiedCryptoAmount(true);
                          setTimeout(() => setCopiedCryptoAmount(false), 2500);
                        }}
                        className="px-3 py-1.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-mono text-[11px] rounded transition-colors flex items-center gap-1"
                      >
                        {copiedCryptoAmount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCryptoAmount ? 'Copiado!' : 'Copiar Valor'}</span>
                      </button>
                    </div>

                    {/* Wallet Address */}
                    <div className="space-y-1 font-mono">
                      <span className="text-[10px] text-[#B5AA9C] uppercase block">
                        Endereço da Carteira ({cryptoInvoice?.network || completedOrder.cryptoDetails?.network}):
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          readOnly
                          value={cryptoInvoice?.merchantWallet || completedOrder.cryptoDetails?.walletAddress || ''}
                          className="w-full bg-[#1C1A18] border border-[#2D2A26] text-[11px] text-[#EDE6DA] p-2.5 rounded-lg select-all focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const addr = cryptoInvoice?.merchantWallet || completedOrder.cryptoDetails?.walletAddress || '';
                            navigator.clipboard.writeText(addr);
                            setCopiedCryptoAddress(true);
                            setTimeout(() => setCopiedCryptoAddress(false), 2500);
                          }}
                          className="px-3 py-2.5 bg-[#C8570F] hover:bg-[#a6450a] text-white rounded-lg transition-colors shrink-0"
                          title="Copiar Endereço"
                        >
                          {copiedCryptoAddress ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Verification Buttons */}
                    <div className="pt-1 space-y-2">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          type="button"
                          onClick={() => handleVerifyCryptoPayment(false)}
                          disabled={isCheckingCrypto || completedOrder.status === 'pago'}
                          className="flex-1 py-2.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-mono font-bold text-xs uppercase rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isCheckingCrypto ? 'animate-spin text-[#C8570F]' : ''}`} />
                          <span>{isCheckingCrypto ? 'Consultando...' : 'Verificar na Blockchain'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleVerifyCryptoPayment(true)}
                          disabled={isCheckingCrypto || completedOrder.status === 'pago'}
                          className="py-2.5 px-3 bg-emerald-900/60 hover:bg-emerald-800 border border-emerald-600 text-emerald-200 font-mono font-bold text-[11px] uppercase rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          title="Simula a confirmação de mineração/bloco para testes imediatos"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Simular Confirmação Instantânea</span>
                        </button>
                      </div>

                      {cryptoCheckFeedback && (
                        <div className="p-2.5 bg-[#1C1A18] border border-[#C8570F]/40 text-xs font-mono text-[#EDE6DA] rounded flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{cryptoCheckFeedback}</span>
                        </div>
                      )}

                      {/* Transaction Hash */}
                      {(cryptoInvoice?.txHash || completedOrder.cryptoDetails?.txHash) && (
                        <div className="text-[11px] font-mono text-[#B5AA9C] pt-1">
                          <span>TxID: </span>
                          <span className="text-emerald-400 break-all">
                            {cryptoInvoice?.txHash || completedOrder.cryptoDetails?.txHash}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Delivery & Package Details Card */}
            <div className="bg-[#EDE6DA]/40 border border-[#B5AA9C]/40 p-5 rounded-xl space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-[#B5AA9C]/30 pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#141210] flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#C8570F]" />
                  <span>Logística dos Correios & Entrega</span>
                </span>
                <span className="text-xs font-mono font-bold text-[#141210]">
                  Etiqueta: {completedOrder.id}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-[#A89F82] uppercase text-[10px] block font-bold">Endereço de Destino:</span>
                  <p className="text-[#141210] font-sans font-medium mt-0.5">
                    {completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.number}
                    {completedOrder.shippingAddress.complement ? ` - ${completedOrder.shippingAddress.complement}` : ''}
                  </p>
                  <p className="text-[#141210]/70 font-sans">
                    {completedOrder.shippingAddress.neighborhood} &bull; {completedOrder.shippingAddress.city} - {completedOrder.shippingAddress.state}
                  </p>
                  <p className="text-[#A89F82] font-mono mt-0.5">CEP: {completedOrder.shippingAddress.cep}</p>
                </div>

                <div>
                  <span className="text-[#A89F82] uppercase text-[10px] block font-bold">Destinatário & Contato:</span>
                  <p className="text-[#141210] font-sans font-medium mt-0.5">{completedOrder.customerName}</p>
                  <p className="text-[#141210]/70 font-mono">WhatsApp: {completedOrder.customerPhone}</p>
                  <p className="text-[#141210]/70 font-mono">CPF: {completedOrder.customerCpf}</p>
                </div>
              </div>

              {/* Items summary */}
              <div className="pt-2 border-t border-[#B5AA9C]/30 divide-y divide-[#B5AA9C]/20">
                {completedOrder.items.map((it, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-12 rounded-md overflow-hidden bg-white border border-[#B5AA9C]/40 flex-shrink-0">
                        <Image src={it.image} alt={it.productName} fill className="object-cover" unoptimized />
                      </div>
                      <div>
                        <p className="font-bold text-[#141210] line-clamp-1">{it.productName}</p>
                        <p className="text-[#A89F82] font-mono text-[11px]">
                          Tam: {it.size} &bull; {it.color} &bull; Qtd: {it.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-[#141210]">
                      R$ {(it.price * it.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Totals */}
              <div className="pt-3 border-t border-[#B5AA9C]/30 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-[#141210]/70">
                  <span>Subtotal das Peças:</span>
                  <span>R$ {completedOrder.subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                {completedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#C8570F] font-bold">
                    <span>Desconto Aplicado:</span>
                    <span>- R$ {completedOrder.discount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#141210]/70">
                  <span>Frete Correios:</span>
                  <span>{completedOrder.shippingCost === 0 ? 'GRÁTIS' : `R$ ${completedOrder.shippingCost.toFixed(2).replace('.', ',')}`}</span>
                </div>
                <div className="flex justify-between text-base font-black text-[#141210] pt-2 border-t border-[#B5AA9C]/30">
                  <span>Total Final:</span>
                  <span className="text-[#C8570F] font-sans">
                    R$ {completedOrder.total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <a
                href={`https://wa.me/5538998745210?text=${whatsappOrderMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer font-mono"
              >
                <MessageCircle className="w-4 h-4 text-[#EDE6DA]" />
                <span>Receber Atualizações no WhatsApp</span>
              </a>

              <Link
                href={trackingUrl}
                className="w-full sm:w-auto px-6 py-3.5 bg-white border border-[#B5AA9C] hover:border-[#141210] text-[#141210] font-bold text-xs uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer font-mono"
              >
                <Truck className="w-4 h-4 text-[#C8570F]" />
                <span>Rastrear Entrega Oficial</span>
              </Link>
            </div>

          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#141210] hover:text-[#C8570F] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Início da Loja VintaMOC</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // ============================================================================
  // EMPTY CART FALLBACK
  // ============================================================================
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#EDE6DA] text-[#141210] flex items-center justify-center p-4 font-sans">
        <div className="text-center space-y-5 max-w-md bg-white p-8 sm:p-10 border border-[#B5AA9C]/40 rounded-2xl shadow-xl">
          <div className="w-16 h-16 bg-[#EDE6DA] flex items-center justify-center mx-auto text-[#C8570F] rounded-full">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-black uppercase text-[#141210] tracking-tight">Sua sacola está vazia</h2>
            <p className="text-xs text-[#141210]/70 font-sans">
              Explore o catálogo autoral VintaMOC e garanta camisetas 260g, moletons 400g ou calças cargo com frete grátis.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase tracking-wider font-mono rounded-full transition-colors shadow-md"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explorar Vitrine Oficial</span>
          </Link>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: MAIN MULTI-STEP GUIDED CHECKOUT
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#EDE6DA] text-[#141210] font-sans pb-16">
      
      {/* Discreet Processing Modal when Submitting Order */}
      {isSubmitting && (
        <div className="fixed inset-0 z-[99999] bg-[#141210]/75 backdrop-blur-xs flex flex-col items-center justify-center p-4 select-none">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center space-y-4 shadow-2xl border border-[#B5AA9C]/40">
            <div className="w-12 h-12 rounded-full bg-[#EDE6DA] text-[#C8570F] flex items-center justify-center mx-auto">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black uppercase text-[#141210]">Processando Pedido Seguro</h3>
              <p className="text-xs text-[#141210]/70 font-mono">Criptografando dados SSL 256-Bit e gerando comprovante...</p>
            </div>
          </div>
        </div>
      )}
      
      {/* 1. Header with Confidence & Security */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#B5AA9C]/40 py-3.5 sticky top-0 z-30 shadow-xs">
        <div className="vinta-container flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 text-xs font-bold text-[#141210]/80 hover:text-[#C8570F] transition-colors font-mono uppercase">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Voltar à loja</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl font-black text-[#141210] uppercase tracking-[-0.04em] font-sans">
              VINTAMOC
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#A89F82] font-bold uppercase hidden md:inline">
              | Checkout Seguro
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#141210] text-xs font-bold bg-[#EDE6DA]/60 px-2.5 sm:px-3 py-1 rounded-full border border-[#B5AA9C]/40 font-mono">
            <Lock className="w-3.5 h-3.5 text-[#C8570F]" />
            <span className="hidden sm:inline">SSL 256-Bit &bull; Mercado Pago</span>
          </div>
        </div>
      </header>

      {/* 2. Urgency & Stock Reservation Notice */}
      <div className="bg-[#141210] text-[#EDE6DA] text-xs font-mono py-2 border-b border-[#B5AA9C]/20">
        <div className="vinta-container flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#C8570F] animate-pulse shrink-0" />
            <span>
              Suas peças estão reservadas por <strong className="text-[#C8570F] text-sm">{formattedTimer}</strong>
            </span>
          </div>
          <span className="text-[#B5AA9C] text-[11px] hidden md:inline">
            Despacho Full em 24h direto do Ateliê em Montes Claros (MG)
          </span>
        </div>
      </div>

      {/* 3. Step Progression Indicator */}
      <div className="vinta-container pt-5 sm:pt-6">
        <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-4 shadow-sm flex items-center justify-between">
          
          {/* Step 1 Pill */}
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className={`flex items-center gap-2 text-xs font-mono font-bold cursor-pointer transition-colors ${
              currentStep === 1 ? 'text-[#C8570F]' : 'text-[#141210]/70 hover:text-[#141210]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep === 1 ? 'bg-[#C8570F] text-[#EDE6DA]' : 'bg-[#EDE6DA] text-[#141210]'
            }`}>
              1
            </span>
            <span className="hidden sm:inline uppercase">Sacola & Peças</span>
          </button>

          <div className="flex-1 h-0.5 bg-[#B5AA9C]/30 mx-3 sm:mx-6" />

          {/* Step 2 Pill */}
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className={`flex items-center gap-2 text-xs font-mono font-bold cursor-pointer transition-colors ${
              currentStep === 2 ? 'text-[#C8570F]' : 'text-[#141210]/70 hover:text-[#141210]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep === 2 ? 'bg-[#C8570F] text-[#EDE6DA]' : currentStep > 2 ? 'bg-[#141210] text-[#EDE6DA]' : 'bg-[#EDE6DA] text-[#141210]'
            }`}>
              2
            </span>
            <span className="hidden sm:inline uppercase">Entrega & Correios</span>
          </button>

          <div className="flex-1 h-0.5 bg-[#B5AA9C]/30 mx-3 sm:mx-6" />

          {/* Step 3 Pill */}
          <button
            type="button"
            onClick={() => {
              if (validateStep2()) setCurrentStep(3);
            }}
            className={`flex items-center gap-2 text-xs font-mono font-bold cursor-pointer transition-colors ${
              currentStep === 3 ? 'text-[#C8570F]' : 'text-[#141210]/70 hover:text-[#141210]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep === 3 ? 'bg-[#C8570F] text-[#EDE6DA]' : 'bg-[#EDE6DA] text-[#141210]'
            }`}>
              3
            </span>
            <span className="hidden sm:inline uppercase">Pagamento Seguro</span>
          </button>

        </div>
      </div>

      {/* Main Grid Content */}
      <main className="vinta-container pt-5 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* ========================================================
              LEFT COLUMN: GUIDED STEP FORMS (7 COLS)
              ======================================================== */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* ----------------------------------------------------
                PASSO 1: REVISÃO DE ITENS & SACOLA
                ---------------------------------------------------- */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Free Shipping Bar */}
                <div className="bg-white border border-[#B5AA9C]/40 p-4 rounded-2xl shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="flex items-center gap-1.5 font-bold text-[#141210]">
                      <Truck className="w-4 h-4 text-[#C8570F]" />
                      {amountNeededForFreeShipping === 0 ? (
                        <strong className="text-emerald-700">PARABÉNS! VOCÊ GANHOU FRETE GRÁTIS CORREIOS</strong>
                      ) : (
                        <span>
                          Faltam <strong>R$ {amountNeededForFreeShipping.toFixed(2).replace('.', ',')}</strong> para Frete Grátis Correios
                        </span>
                      )}
                    </span>
                    <span className="font-bold text-[#A89F82]">
                      {subtotal >= 199 ? '100%' : `${Math.round((subtotal / 199) * 100)}%`}
                    </span>
                  </div>
                  <div className="w-full bg-[#EDE6DA] h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#C8570F] to-emerald-600 transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(100, (subtotal / 199) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#B5AA9C]/30 pb-3">
                    <h2 className="text-sm font-black text-[#141210] uppercase tracking-tight flex items-center gap-2 font-mono">
                      <ShoppingBag className="w-4 h-4 text-[#C8570F]" />
                      <span>Peças Selecionadas ({items.length})</span>
                    </h2>
                    <span className="text-xs font-mono text-[#A89F82]">Peso est.: {estimatedWeightKg} kg</span>
                  </div>

                  <div className="divide-y divide-[#B5AA9C]/20">
                    {items.map((it) => (
                      <div key={`${it.product.id}-${it.selectedSize}-${it.selectedColor}`} className="py-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#EDE6DA]/40 border border-[#B5AA9C]/30 flex-shrink-0">
                            <Image
                              src={it.product.images[0]}
                              alt={it.product.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <h3 className="text-xs font-bold uppercase text-[#141210] truncate font-sans">
                              {it.product.name}
                            </h3>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-[#A89F82]">
                              <span className="px-1.5 py-0.5 bg-[#EDE6DA] rounded-xs text-[#141210] font-bold">
                                Tam: {it.selectedSize}
                              </span>
                              <span>&bull;</span>
                              <span className="truncate">{it.selectedColor}</span>
                            </div>
                            <span className="text-xs font-mono font-black text-[#141210] block">
                              R$ {it.product.price.toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="flex items-center border border-[#B5AA9C]/60 rounded-full overflow-hidden bg-[#EDE6DA]/40">
                            <button
                              type="button"
                              onClick={() => updateQuantity(it.product.id, it.selectedSize, it.selectedColor, -1)}
                              className="w-7 h-7 flex items-center justify-center text-xs font-bold hover:bg-[#B5AA9C]/30 transition-colors"
                              aria-label="Diminuir quantidade"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-xs font-mono font-bold text-[#141210]">
                              {it.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(it.product.id, it.selectedSize, it.selectedColor, 1)}
                              className="w-7 h-7 flex items-center justify-center text-xs font-bold hover:bg-[#B5AA9C]/30 transition-colors"
                              aria-label="Aumentar quantidade"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(it.product.id, it.selectedSize, it.selectedColor)}
                            className="p-1.5 text-neutral-400 hover:text-rose-600 transition-colors cursor-pointer"
                            title="Remover item"
                            aria-label="Remover item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 1-Click Order Bump Card */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  isBumpInCart
                    ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md'
                    : 'bg-white border-[#B5AA9C]/50 hover:border-[#C8570F]'
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-[#EDE6DA] flex-shrink-0">
                        <Image src={bumpProduct.images[0]} alt={bumpProduct.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.2 bg-[#C8570F] text-[#EDE6DA] text-[9px] font-mono font-black uppercase rounded-full">
                            OFERTA EXCLUSIVA DO CHECKOUT
                          </span>
                        </div>
                        <h4 className="text-xs font-bold uppercase line-clamp-1">{bumpProduct.name}</h4>
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span className="line-through text-neutral-400 text-[11px]">R$ 49,90</span>
                          <span className="font-bold text-[#C8570F]">Apenas R$ 29,90</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={toggleBumpProduct}
                      className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
                        isBumpInCart
                          ? 'bg-[#C8570F] text-[#EDE6DA] shadow-xs'
                          : 'bg-[#141210] text-[#EDE6DA] hover:bg-[#C8570F]'
                      }`}
                    >
                      {isBumpInCart ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Adicionado!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Adicionar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Next Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(2);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full py-4 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase tracking-wider font-mono rounded-full transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continuar para Identificação & Entrega</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* ----------------------------------------------------
                PASSO 2: IDENTIFICAÇÃO & ENTREGA CORREIOS (100% SEM LOGIN)
                ---------------------------------------------------- */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Banner de Compra Rápida sem Login */}
                <div className="bg-[#141210] text-[#EDE6DA] p-4 sm:p-5 rounded-2xl border border-[#C8570F]/50 shadow-md flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C8570F]/20 text-[#C8570F] border border-[#C8570F]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-4 h-4 fill-[#C8570F]" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xs sm:text-sm font-black uppercase font-mono tracking-wider text-[#EDE6DA]">
                          Compra Rápida Sem Login
                        </h3>
                        <span className="px-2 py-0.5 bg-[#C8570F] text-white text-[9px] font-mono font-bold uppercase rounded-full whitespace-nowrap shrink-0">
                          Sem Senha
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleQuickDemoFill}
                        className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#C8570F] hover:text-[#EDE6DA] underline transition-colors cursor-pointer"
                        title="Preenche campos automaticamente para teste rápido"
                      >
                        <Zap className="w-3 h-3 shrink-0" />
                        <span>Preencher Dados de Teste</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-[#B5AA9C] leading-relaxed">
                      Você <strong className="text-[#EDE6DA]">não precisa criar conta, cadastrar senha ou aguardar e-mail</strong>. Basta informar onde entregar suas peças e escolher a forma de pagamento.
                    </p>
                  </div>
                </div>

                {/* 1. Identification Form */}
                <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#B5AA9C]/30 pb-3">
                    <h2 className="text-xs sm:text-sm font-black text-[#141210] uppercase tracking-tight flex items-center gap-2 font-mono">
                      <span className="w-5 h-5 rounded-full bg-[#141210] text-[#EDE6DA] text-xs flex items-center justify-center shrink-0">1</span>
                      <span>Dados do Destinatário</span>
                    </h2>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0">
                      Sem Cadastro Prévio
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[#141210] font-bold block">Nome Completo *</label>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Ex: Gabriel Santos Silva"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.name ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.name && <span className="text-[10px] text-rose-600 block">{formErrors.name}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">E-mail para Confirmação *</label>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.email ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.email && <span className="text-[10px] text-rose-600 block">{formErrors.email}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">WhatsApp / Telefone *</label>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        required
                        placeholder="(38) 99874-5210"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: formatPhone(e.target.value) });
                          if (formErrors.phone) setFormErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.phone ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.phone && <span className="text-[10px] text-rose-600 block">{formErrors.phone}</span>}
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <div className="flex items-center justify-between">
                        <label className="text-[#141210] font-bold block">CPF do Titular *</label>
                        <span className="text-[10px] text-[#A89F82]">Obrigatório para emissão de Nota Fiscal</span>
                      </div>
                      <input
                        type="text"
                        name="cpf"
                        inputMode="numeric"
                        required
                        placeholder="000.000.000-00"
                        value={formData.cpf}
                        onChange={(e) => {
                          setFormData({ ...formData, cpf: formatCpf(e.target.value) });
                          if (formErrors.cpf) setFormErrors((prev) => ({ ...prev, cpf: '' }));
                        }}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.cpf ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.cpf && <span className="text-[10px] text-rose-600 block">{formErrors.cpf}</span>}
                    </div>
                  </div>
                </div>

                {/* 2. Address & Correios Real-Time Shipping */}
                <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                  <h2 className="text-xs sm:text-sm font-black text-[#141210] uppercase tracking-tight flex items-center gap-2 border-b border-[#B5AA9C]/30 pb-3 font-mono">
                    <span className="w-5 h-5 rounded-full bg-[#141210] text-[#EDE6DA] text-xs flex items-center justify-center shrink-0">2</span>
                    <span>Endereço de Entrega & Correios</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                    <div className="sm:col-span-1 space-y-1">
                      <label className="text-[#141210] font-bold flex items-center justify-between">
                        <span>CEP de Destino *</span>
                        {isCalculatingShipping && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C8570F]" />}
                      </label>
                      <input
                        type="text"
                        name="cep"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        required
                        placeholder="39400-000"
                        value={formData.cep}
                        onChange={handleCepInputChange}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.cep ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.cep && <span className="text-[10px] text-rose-600 block">{formErrors.cep}</span>}
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[#141210] font-bold block">Rua / Logradouro *</label>
                      <input
                        type="text"
                        name="street"
                        autoComplete="address-line1"
                        required
                        placeholder="Ex: Rua Dr. Veloso"
                        value={formData.street}
                        onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.street ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.street && <span className="text-[10px] text-rose-600 block">{formErrors.street}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">Número *</label>
                      <input
                        type="text"
                        name="number"
                        autoComplete="address-line2"
                        required
                        placeholder="Ex: 480"
                        value={formData.number}
                        onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                        className={`w-full bg-[#EDE6DA]/30 border text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] ${
                          formErrors.number ? 'border-rose-500' : 'border-[#B5AA9C]/60'
                        }`}
                      />
                      {formErrors.number && <span className="text-[10px] text-rose-600 block">{formErrors.number}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">Complemento (Opcional)</label>
                      <input
                        type="text"
                        name="complement"
                        placeholder="Apto, Bloco..."
                        value={formData.complement}
                        onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                        className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">Bairro</label>
                      <input
                        type="text"
                        name="neighborhood"
                        autoComplete="address-level3"
                        placeholder="Bairro"
                        value={formData.neighborhood}
                        onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                        className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[#141210] font-bold block">Cidade</label>
                      <input
                        type="text"
                        name="city"
                        autoComplete="address-level2"
                        placeholder="Cidade"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#141210] font-bold block">Estado (UF)</label>
                      <input
                        type="text"
                        name="state"
                        autoComplete="address-level1"
                        maxLength={2}
                        placeholder="MG"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                        className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] uppercase"
                      />
                    </div>
                  </div>

                  {/* Shipping Options Selector */}
                  <div className="pt-4 border-t border-[#B5AA9C]/30 space-y-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#141210] flex items-center justify-between">
                      <span>Escolha a modalidade dos Correios:</span>
                      {isCalculatingShipping && <span className="text-[#C8570F] text-[11px]">Atualizando cotação...</span>}
                    </span>

                    {shippingOptions.length > 0 ? (
                      <div className="space-y-2.5">
                        {shippingOptions.map((opt) => {
                          const isSelected = selectedShippingService === opt.serviceId;
                          return (
                            <div
                              key={opt.serviceId}
                              onClick={() => {
                                setSelectedShippingService(opt.serviceId);
                                setCustomShippingCost(opt.price);
                              }}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                                isSelected
                                  ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]/50'
                                  : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                                  isSelected ? 'border-[#C8570F] bg-[#C8570F] text-[#EDE6DA]' : 'border-[#B5AA9C] bg-white'
                                }`}>
                                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                </div>
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <strong className="text-xs font-mono uppercase font-bold">{opt.name}</strong>
                                    {opt.badge && (
                                      <span className={`px-2 py-0.2 rounded-full text-[9px] font-mono font-black uppercase ${
                                        isSelected ? 'bg-[#C8570F] text-[#EDE6DA]' : 'bg-neutral-100 text-[#141210]'
                                      }`}>
                                        {opt.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className={`text-[11px] ${isSelected ? 'text-[#B5AA9C]' : 'text-[#141210]/70'}`}>
                                    {opt.deliveryEstimateText} &bull; {opt.description}
                                  </p>
                                </div>
                              </div>

                              <div className="text-right flex-shrink-0">
                                {opt.price === 0 ? (
                                  <strong className="text-xs font-mono font-black text-emerald-500 uppercase">
                                    GRÁTIS
                                  </strong>
                                ) : (
                                  <strong className="text-sm font-mono font-black">
                                    R$ {opt.price.toFixed(2).replace('.', ',')}
                                  </strong>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-4 bg-[#EDE6DA]/40 rounded-xl border border-[#B5AA9C]/30 text-xs font-mono text-[#141210]/70 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#C8570F]" />
                        <span>Digite o seu CEP acima para listar as cotações oficiais dos Correios (PAC e SEDEX).</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Back and Forward Buttons */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-3 px-6 bg-white border border-[#B5AA9C] hover:border-[#141210] text-[#141210] font-bold text-xs uppercase font-mono rounded-full transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar à Sacola</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleProceedToPayment}
                    className="py-4 px-8 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase tracking-wider font-mono rounded-full transition-all shadow-md cursor-pointer flex items-center gap-2"
                  >
                    <span>Avançar para Pagamento Seguro</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* ----------------------------------------------------
                PASSO 3: PAGAMENTO SEGURO
                ---------------------------------------------------- */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-[#B5AA9C]/30 pb-3">
                    <h2 className="text-sm font-black text-[#141210] uppercase tracking-tight flex items-center gap-2 font-mono">
                      <span className="w-5 h-5 rounded-full bg-[#141210] text-[#EDE6DA] text-xs flex items-center justify-center">3</span>
                      <span>Forma de Pagamento Oficial</span>
                    </h2>
                    <span className="text-xs font-mono text-emerald-700 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      Ambiente Protegido
                    </span>
                  </div>

                  {/* Payment Tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'pix'
                          ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]'
                          : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <QrCode className="w-5 h-5 text-[#C8570F]" />
                      <span className="font-bold">Pix Oficial</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#C8570F] text-[#EDE6DA] font-black">
                        5% OFF
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('credit_card')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'credit_card'
                          ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]'
                          : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-[#C8570F]" />
                      <span className="font-bold">Cartão</span>
                      <span className="text-[9px] text-[#A89F82]">Até 10x s/ juros</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('crypto')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'crypto'
                          ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]'
                          : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <Coins className="w-5 h-5 text-[#C8570F]" />
                      <span className="font-bold">Cripto API</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#C8570F] text-[#EDE6DA] font-black">
                        5% OFF
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('mercadocredito')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'mercadocredito'
                          ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]'
                          : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <Zap className="w-5 h-5 text-[#C8570F]" />
                      <span className="font-bold">Mercado Pago</span>
                      <span className="text-[9px] text-[#A89F82]">Saldo ou Linha</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('whatsapp')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        paymentMethod === 'whatsapp'
                          ? 'bg-[#141210] text-[#EDE6DA] border-[#141210] shadow-md ring-2 ring-[#C8570F]'
                          : 'bg-white border-[#B5AA9C]/40 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <MessageCircle className="w-5 h-5 text-[#C8570F]" />
                      <span className="font-bold">WhatsApp</span>
                      <span className="text-[9px] text-[#A89F82]">Ateliê SAC</span>
                    </button>
                  </div>

                  {/* CRYPTO PAYMENT DETAILS */}
                  {paymentMethod === 'crypto' && (
                    <div className="p-4 sm:p-5 bg-[#141210] text-[#EDE6DA] border border-[#C8570F]/50 rounded-xl space-y-4 font-mono text-xs shadow-md">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2D2A26] pb-3">
                        <div className="flex items-center gap-2 font-bold text-sm text-[#EDE6DA]">
                          <Coins className="w-4 h-4 text-[#C8570F]" />
                          <span>Gateway Cripto Nativo VintaMOC</span>
                        </div>
                        <span className="px-2.5 py-0.5 bg-[#C8570F] text-white text-[10px] font-bold uppercase rounded-full self-start sm:self-auto">
                          5% OFF Aplicado Automaticamente
                        </span>
                      </div>

                      {/* Currency Selector */}
                      <div className="space-y-2">
                        <label className="text-[11px] text-[#B5AA9C] block uppercase font-bold">
                          Selecione a Criptomoeda para Pagamento:
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {(['USDT', 'BTC', 'ETH', 'SOL'] as CryptoCurrency[]).map((c) => {
                            const net = CRYPTO_NETWORKS[c];
                            const rate = cryptoRates[c];
                            const isSelected = selectedCrypto === c;

                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => setSelectedCrypto(c)}
                                className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#C8570F]/15 border-[#C8570F] text-[#EDE6DA] ring-1 ring-[#C8570F]'
                                    : 'bg-[#1C1A18] border-[#2D2A26] text-[#B5AA9C] hover:border-[#A89F82]'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-sm text-[#EDE6DA]">{c}</span>
                                  {isSelected && <Check className="w-3.5 h-3.5 text-[#C8570F]" />}
                                </div>
                                <div className="text-[10px] text-[#A89F82] truncate">{net.name}</div>
                                <div className="text-[9px] text-[#B5AA9C] mt-1 font-sans">
                                  1 {c} ≈ R$ {rate > 1000 ? rate.toLocaleString('pt-BR') : rate.toFixed(2)}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Total in Crypto Card */}
                      <div className="p-3.5 bg-[#1C1A18] border border-[#2D2A26] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] text-[#B5AA9C] block uppercase">
                            Total a transferir ({CRYPTO_NETWORKS[selectedCrypto].network}):
                          </span>
                          <div className="text-xl font-bold font-mono text-[#C8570F] flex items-baseline gap-1.5">
                            <span>{estimatedCryptoAmount}</span>
                            <span className="text-sm text-[#EDE6DA]">{selectedCrypto}</span>
                          </div>
                        </div>

                        <div className="text-right sm:text-right text-[11px] font-sans text-[#B5AA9C]">
                          <div>Equivalente: <strong className="text-[#EDE6DA] font-mono">R$ {finalTotal.toFixed(2).replace('.', ',')}</strong></div>
                          <div className="text-[10px] text-emerald-400">Economia de 5% no checkout</div>
                        </div>
                      </div>

                      <div className="text-[11px] text-[#B5AA9C] font-sans flex items-start gap-2 pt-1 leading-relaxed">
                        <Wallet className="w-4 h-4 text-[#C8570F] shrink-0 mt-0.5" />
                        <span>
                          Compatível com qualquer carteira (Metamask, TrustWallet, Phantom, Binance, Coinbase, Ledger). O QR Code e a carteira de depósito serão gerados na conclusão do pedido com 30 minutos de cotação garantida.
                        </span>
                      </div>
                    </div>
                  )}

                  {/* PIX DETAILS */}
                  {paymentMethod === 'pix' && (
                    <div className="p-4 bg-[#EDE6DA]/40 border border-[#B5AA9C]/30 rounded-xl space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-[#C8570F] font-bold">
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Desconto Extra de 5% no Pix ativado!</span>
                      </div>
                      <p className="text-[#141210]/80 font-sans leading-relaxed">
                        Ao clicar em Finalizar Pedido, você receberá o <strong>QR Code instantâneo</strong> e o código <strong>Pix Copia e Cola</strong>. A confirmação ocorre em até 10 segundos e seu pacote entra imediatamente em separação na confecção.
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-[#A89F82]">
                        <ShieldCheck className="w-4 h-4 text-[#141210]" />
                        <span>Garantia de Entrega e Devolução Grátis em até 30 dias</span>
                      </div>
                    </div>
                  )}

                  {/* CREDIT CARD DETAILS */}
                  {paymentMethod === 'credit_card' && (
                    <div className="space-y-4 pt-2 font-mono text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-[#141210] font-bold block">Número do Cartão *</label>
                          <input
                            type="text"
                            required
                            placeholder="0000 0000 0000 0000"
                            value={cardData.number}
                            onChange={(e) => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                            className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-[#141210] font-bold block">Nome Impresso no Cartão *</label>
                          <input
                            type="text"
                            required
                            placeholder="GABRIEL S SILVA"
                            value={cardData.holder}
                            onChange={(e) => setCardData({ ...cardData, holder: e.target.value.toUpperCase() })}
                            className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] uppercase"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[#141210] font-bold block">Validade (MM/AA) *</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/AA"
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: formatExpiry(e.target.value) })}
                            className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[#141210] font-bold block">Código CVV *</label>
                          <input
                            type="text"
                            required
                            maxLength={4}
                            placeholder="123"
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                            className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F]"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-[#141210] font-bold block">Parcelamento em até 10x sem juros *</label>
                          <select
                            value={cardData.installments}
                            onChange={(e) => setCardData({ ...cardData, installments: e.target.value })}
                            className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-[#141210] p-3 rounded-xl focus:outline-none focus:border-[#C8570F] cursor-pointer"
                          >
                            {installmentOptions.map((opt) => (
                              <option key={opt.times} value={opt.times.toString()}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-2 text-[10px] text-[#A89F82]">
                        <Lock className="w-3.5 h-3.5 text-[#141210]" />
                        <span>Seus dados são criptografados com certificado SSL de 256 bits.</span>
                      </div>
                    </div>
                  )}

                  {/* MERCADO PAGO OPTION */}
                  {paymentMethod === 'mercadocredito' && (
                    <div className="p-4 bg-[#EDE6DA]/40 border border-[#B5AA9C]/30 rounded-xl space-y-2 font-mono text-xs">
                      <p className="text-[#141210] font-sans">
                        Pague com facilidade usando sua conta <strong>Mercado Pago</strong>, cartão pré-cadastrado ou linha do <strong>Mercado Crédito</strong> parcelado.
                      </p>
                    </div>
                  )}

                  {/* WHATSAPP SAC OPTION */}
                  {paymentMethod === 'whatsapp' && (
                    <div className="p-4 bg-[#EDE6DA]/40 border border-[#B5AA9C]/30 rounded-xl space-y-2 font-mono text-xs">
                      <p className="text-[#141210] font-sans">
                        Um consultor de vendas do Ateliê em Montes Claros entrará em contato com você via WhatsApp com o resumo pronto para pagamento assistido.
                      </p>
                    </div>
                  )}

                </div>

                {/* Final Submit Button */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(2);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-3 px-6 bg-white border border-[#B5AA9C] hover:border-[#141210] text-[#141210] font-bold text-xs uppercase font-mono rounded-full transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar à Entrega</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmitOrder}
                    disabled={isSubmitting}
                    className="flex-1 py-4 px-8 bg-[#C8570F] hover:bg-[#D96516] disabled:opacity-50 text-[#EDE6DA] font-black text-xs sm:text-sm uppercase tracking-wider font-mono rounded-full transition-all shadow-xl hover:shadow-2xl cursor-pointer flex items-center justify-center gap-2 transform active:scale-98"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#EDE6DA]" />
                        <span>Processando Pedido Seguro...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-[#EDE6DA]" />
                        <span>FINALIZAR PEDIDO SEGURO (R$ {finalTotal.toFixed(2).replace('.', ',')})</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* ========================================================
              RIGHT COLUMN: STICKY ORDER SUMMARY (5 COLS)
              ======================================================== */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
            
            <div className="bg-white border border-[#B5AA9C]/40 rounded-2xl p-6 shadow-sm space-y-5">
              
              <div className="flex items-center justify-between border-b border-[#B5AA9C]/30 pb-3">
                <h3 className="text-sm font-black text-[#141210] uppercase tracking-tight font-mono">
                  Resumo do Pedido
                </h3>
                <span className="text-xs font-mono text-[#A89F82] font-bold">
                  {items.length} {items.length === 1 ? 'item' : 'itens'}
                </span>
              </div>

              {/* Items overview scrollable */}
              <div className="max-h-56 overflow-y-auto divide-y divide-[#B5AA9C]/20 pr-1 scrollbar-none">
                {items.map((it) => (
                  <div key={`${it.product.id}-${it.selectedSize}-${it.selectedColor}`} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative w-10 h-12 rounded-md overflow-hidden bg-[#EDE6DA] border border-[#B5AA9C]/30 flex-shrink-0">
                        <Image src={it.product.images[0]} alt={it.product.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#141210] line-clamp-1">{it.product.name}</p>
                        <p className="text-[#A89F82] text-[10.5px] font-mono">
                          {it.selectedSize} &bull; Qtd: {it.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-[#141210] flex-shrink-0">
                      R$ {(it.product.price * it.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon Form */}
              <div className="pt-2 border-t border-[#B5AA9C]/30 space-y-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#A89F82] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="CUPOM DE DESCONTO"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/60 text-xs font-mono font-bold uppercase py-2 pl-9 pr-3 rounded-lg focus:outline-none focus:border-[#C8570F]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-mono font-bold text-xs uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    Aplicar
                  </button>
                </form>

                {couponFeedback && (
                  <p className={`text-[11px] font-mono font-bold ${
                    couponFeedback.type === 'success' ? 'text-emerald-700' : 'text-rose-600'
                  }`}>
                    {couponFeedback.message}
                  </p>
                )}

                {/* Quick coupon chips */}
                {!coupon && (
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    <span className="text-[10px] font-mono text-[#A89F82]">Sugestões:</span>
                    <button
                      type="button"
                      onClick={() => applyCoupon('FREEDAY')}
                      className="px-2 py-0.5 bg-[#EDE6DA] hover:bg-[#141210] hover:text-[#EDE6DA] text-[#141210] text-[10px] font-mono font-bold uppercase rounded-md transition-colors"
                    >
                      FREEDAY (-15%)
                    </button>
                    <button
                      type="button"
                      onClick={() => applyCoupon('VINTA10')}
                      className="px-2 py-0.5 bg-[#EDE6DA] hover:bg-[#141210] hover:text-[#EDE6DA] text-[#141210] text-[10px] font-mono font-bold uppercase rounded-md transition-colors"
                    >
                      VINTA10 (-10%)
                    </button>
                  </div>
                )}
              </div>

              {/* Price Calculation Breakdown */}
              <div className="pt-3 border-t border-[#B5AA9C]/30 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-[#141210]/70">
                  <span>Subtotal:</span>
                  <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C8570F] font-bold">
                    <span>Cupom ({coupon}):</span>
                    <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}

                {paymentMethod === 'pix' && pixDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Desconto Pix Oficial (5%):</span>
                    <span>- R$ {pixDiscount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#141210]/70">
                  <span>Frete Correios:</span>
                  <span>
                    {shippingCost === 0 ? (
                      <strong className="text-emerald-700 font-bold">GRÁTIS</strong>
                    ) : (
                      `R$ ${shippingCost.toFixed(2).replace('.', ',')}`
                    )}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-3 border-t border-[#B5AA9C]/30">
                  <div className="space-y-0.5">
                    <span className="text-sm font-black uppercase text-[#141210] font-sans block">Total a Pagar:</span>
                    <span className="text-[10px] text-[#A89F82] font-mono">
                      Em até 10x sem juros de R$ {(finalTotal / 10).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-[#C8570F] font-sans">
                    R$ {finalTotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* Trust badges footer */}
              <div className="pt-3 border-t border-[#B5AA9C]/30 grid grid-cols-2 gap-2 text-[10px] font-mono text-[#A89F82]">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#141210]" />
                  <span>30 dias para troca grátis</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#141210]" />
                  <span>Envio segurado Correios</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>

    </div>
  );
}
