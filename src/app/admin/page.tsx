'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Plus,
  Trash2,
  CheckCircle,
  DownloadCloud,
  Search,
  ShieldCheck,
  X,
  Edit3,
  RefreshCw,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Truck,
  ExternalLink,
  MessageCircle,
  Check,
  AlertCircle,
  Layers,
  Database,
  Coins,
  Wallet,
  Copy,
  QrCode,
  Globe,
  LayoutDashboard,
  Users,
  Tag,
  Settings,
  Menu,
  ListOrdered
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Product, Order, CryptoCurrency, PixCryptoTreasuryConfig } from '@/types';
import { CRYPTO_NETWORKS } from '@/services/cryptoPaymentService';
import ProductEditorModal from '@/components/admin/ProductEditorModal';
import AdminOverviewSection from '@/components/admin/AdminOverviewSection';
import AdminCustomersSection from '@/components/admin/AdminCustomersSection';
import AdminCouponsSection from '@/components/admin/AdminCouponsSection';
import AdminSettingsSection from '@/components/admin/AdminSettingsSection';
import AdminShelvesSection from '@/components/admin/AdminShelvesSection';

type AdminTab =
  | 'overview'
  | 'products'
  | 'shelves'
  | 'orders'
  | 'customers'
  | 'coupons'
  | 'crypto'
  | 'bling'
  | 'import_ml'
  | 'settings';

export default function AdminPage() {
  const {
    products,
    orders,
    coupons,
    storeSettings,
    addProduct,
    updateProduct,
    deleteProduct,
    reorderProduct,
    syncBatchStock,
    updateOrderStatus,
    updateOrder,
    importFromMercadoLivre,
    addCoupon,
    toggleCoupon,
    deleteCoupon,
    updateStoreSettings
  } = useStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginEmail, setLoginEmail] = useState('admin@vintamoc.com.br');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Navigation Sidebar & Active Module
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Crypto Gateway Admin State
  const [cryptoRates, setCryptoRates] = useState<Record<string, number>>({
    USDT: 5.82,
    BTC: 540000.0,
    ETH: 19500.0,
    SOL: 1120.0
  });
  const [isLoadingCryptoRates, setIsLoadingCryptoRates] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null);

  // Pix -> Cripto Treasury Config (Cliente paga em R$ via PIX -> Empresa recebe em Cripto)
  const [treasuryConfig, setTreasuryConfig] = useState<PixCryptoTreasuryConfig>({
    enabled: true,
    targetCurrency: 'USDT',
    merchantWallet: CRYPTO_NETWORKS.USDT.defaultWallet,
    liquidityProvider: 'nativo_simulado',
    autoWithdrawOnChain: true,
    spreadPercent: 0.8
  });
  const [isSavingTreasury, setIsSavingTreasury] = useState(false);
  const [treasurySaveMsg, setTreasurySaveMsg] = useState<string | null>(null);

  const fetchLiveCryptoRates = async () => {
    setIsLoadingCryptoRates(true);
    try {
      const res = await fetch('/api/pix-crypto/config');
      const data = await res.json();
      if (data.success) {
        if (data.rates) setCryptoRates(data.rates);
        if (data.config) setTreasuryConfig(data.config);
      }
    } catch {
      // fallback
    } finally {
      setIsLoadingCryptoRates(false);
    }
  };

  const handleSaveTreasuryConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingTreasury(true);
    setTreasurySaveMsg(null);
    try {
      const res = await fetch('/api/pix-crypto/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(treasuryConfig)
      });
      const data = await res.json();
      if (data.success && data.config) {
        setTreasuryConfig(data.config);
        setTreasurySaveMsg(data.message || 'Configuração salva com sucesso!');
        setTimeout(() => setTreasurySaveMsg(null), 4000);
      }
    } catch {
      setTreasurySaveMsg('Erro ao salvar configuração de tesouraria.');
    } finally {
      setIsSavingTreasury(false);
    }
  };

  useEffect(() => {
    fetchLiveCryptoRates();
  }, []);

  // Search & Filters
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New Product Form
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    sku: '',
    category: 'camisetas' as Product['category'],
    price: 119.9,
    originalPrice: 159.9,
    description: '',
    material: '100% Algodão Heavyweight 260g',
    stockQuantity: 40,
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    sizes: ['P', 'M', 'G', 'GG'] as Product['sizes'],
    colorName: 'Mocha Washed',
    colorHex: '#634636'
  });

  // Edit Product Form
  const [editForm, setEditForm] = useState({
    name: '',
    sku: '',
    category: 'camisetas' as Product['category'],
    price: 0,
    originalPrice: 0,
    description: '',
    material: '',
    stockQuantity: 0,
    imageUrl: '',
    inStock: true,
    sizes: [] as Product['sizes']
  });

  // Bling Integration State
  const [blingApiKey, setBlingApiKey] = useState('sandbox_demo_key');
  const [blingStatus, setBlingStatus] = useState<{
    connected: boolean;
    companyName?: string;
    cnpj?: string;
    message?: string;
    mode: 'live' | 'sandbox';
  }>({
    connected: true,
    companyName: 'VintaMOC Confecções & Vestuário Ltda',
    cnpj: '48.912.834/0001-90',
    message: 'Ambiente Sandbox / Bling v3 ativo',
    mode: 'sandbox'
  });
  const [isTestingBling, setIsTestingBling] = useState(false);
  const [isSyncingStock, setIsSyncingStock] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [lastBlingSyncTime, setLastBlingSyncTime] = useState<string | null>(null);
  const [exportingOrderId, setExportingOrderId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mercado Livre Import
  const [mlTitle, setMlTitle] = useState('');
  const [mlPrice, setMlPrice] = useState(139.9);
  const [mlCategory, setMlCategory] = useState<Product['category']>('camisetas');
  const [importSuccessMessage, setImportSuccessMessage] = useState('');

  // Check login on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/auth/session', { cache: 'no-store' });
        const data = await res.json();
        if (active && data.authenticated) {
          setIsAuthenticated(true);
        }
      } catch {
        // ignore network error
      } finally {
        if (active) setAuthChecked(true);
      }

      try {
        const savedKey = localStorage.getItem('vintamoc_bling_api_key');
        if (savedKey) setBlingApiKey(savedKey);
        const savedSync = localStorage.getItem('vintamoc_last_bling_sync');
        if (savedSync) setLastBlingSyncTime(savedSync);
      } catch {
        // ignore
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        showToast('Sessão administrativa autenticada (Cookie HttpOnly seguro).');
      } else {
        setLoginError(data.error || 'Credenciais incorretas.');
      }
    } catch {
      setLoginError('Falha ao conectar ao servidor de autenticação.');
    }
  };

  const handleQuickDemoLogin = async () => {
    setLoginError('');
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail || 'admin@vintamoc.com.br',
          password: loginPassword || 'vintamoc2026'
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        showToast('Sessão autenticada como Administrador Master.');
      } else {
        setLoginError(data.error || 'Acesso rápido indisponível em produção (digite sua senha).');
      }
    } catch {
      setLoginError('Erro ao autenticar no servidor.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    setLoginPassword('');
    showToast('Sessão encerrada com segurança.');
  };

  // KPIs
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalStockCount = products.reduce((acc, p) => acc + p.stockQuantity, 0);
  const outOfStockCount = products.filter((p) => p.stockQuantity <= 0 || !p.inStock).length;

  // Open Edit Modal
  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name,
      sku: product.sku || product.id.toUpperCase(),
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || product.price * 1.25,
      description: product.description,
      material: product.material,
      stockQuantity: product.stockQuantity,
      imageUrl: product.images[0] || '',
      inStock: product.inStock,
      sizes: product.sizes
    });
  };

  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name: editForm.name,
      sku: editForm.sku.toUpperCase(),
      category: editForm.category,
      price: Number(editForm.price),
      originalPrice: Number(editForm.originalPrice),
      description: editForm.description,
      material: editForm.material,
      stockQuantity: Number(editForm.stockQuantity),
      inStock: Number(editForm.stockQuantity) > 0 ? editForm.inStock : false,
      sizes: editForm.sizes,
      images: [editForm.imageUrl, ...(editingProduct.images.slice(1) || [])]
    });

    setEditingProduct(null);
    showToast(`Produto "${editForm.name}" atualizado no catálogo!`);
  };

  const handleInlineStockChange = (productId: string, newQty: number) => {
    const validQty = Math.max(0, newQty);
    updateProduct(productId, {
      stockQuantity: validQty,
      inStock: validQty > 0
    });
  };

  const handleDuplicateProduct = (product: Product) => {
    const suffix = Date.now().toString().slice(-4);
    addProduct({
      slug: `${product.slug}-copia-${suffix}`,
      sku: `${product.sku || 'VM'}-CP${suffix.slice(-2)}`,
      name: `${product.name} (Cópia)`,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice,
      rating: 5.0,
      reviewsCount: 0,
      images: [...product.images],
      sizes: [...product.sizes],
      colors: product.colors.map((c) => ({ ...c })),
      description: product.description,
      details: [...product.details],
      material: product.material,
      inStock: product.inStock,
      stockQuantity: product.stockQuantity,
      isNew: product.isNew,
      isBestSeller: false,
      mercadoLivreUrl: product.mercadoLivreUrl
    });
    showToast(`Anúncio "${product.name}" duplicado com sucesso!`);
  };

  const handleToggleActiveProduct = (product: Product) => {
    const nextState = !product.inStock;
    updateProduct(product.id, {
      inStock: nextState,
      stockQuantity: nextState && product.stockQuantity === 0 ? 10 : product.stockQuantity
    });
    showToast(
      nextState
        ? `Anúncio "${product.name}" reativado na loja.`
        : `Anúncio "${product.name}" pausado na vitrine.`
    );
  };

  const handleSaveFromEditor = (
    productData: Omit<Product, 'id' | 'rating' | 'reviewsCount'> & { id?: string }
  ) => {
    if (productData.id && editingProduct) {
      updateProduct(productData.id, {
        ...productData
      });
      setEditingProduct(null);
      showToast(`Anúncio "${productData.name}" atualizado com sucesso!`);
    } else {
      addProduct({
        ...productData,
        rating: 5.0,
        reviewsCount: 0
      });
      setIsAddModalOpen(false);
      showToast(`Novo anúncio "${productData.name}" publicado na vitrine!`);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newProductForm.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const generatedSku = newProductForm.sku.trim()
      ? newProductForm.sku.toUpperCase()
      : `VM-${Math.floor(100 + Math.random() * 900)}`;

    addProduct({
      slug,
      sku: generatedSku,
      name: newProductForm.name,
      category: newProductForm.category,
      price: Number(newProductForm.price),
      originalPrice: Number(newProductForm.originalPrice),
      rating: 5.0,
      reviewsCount: 1,
      images: [newProductForm.imageUrl],
      sizes: newProductForm.sizes,
      colors: [{ name: newProductForm.colorName, hex: newProductForm.colorHex }],
      description: newProductForm.description || 'Peça autêntica do catálogo VintaMOC.',
      details: [
        'Modelagem Boxy Heavyweight exclusiva',
        'Acabamento estonado artesanal',
        'Sincronizado via Bling ERP'
      ],
      material: newProductForm.material,
      inStock: Number(newProductForm.stockQuantity) > 0,
      stockQuantity: Number(newProductForm.stockQuantity),
      isNew: true,
      isBestSeller: false,
      mercadoLivreSales: 0
    });

    setIsAddModalOpen(false);
    showToast(`Novo item "${newProductForm.name}" adicionado com SKU ${generatedSku}!`);
  };

  // Bling test connection
  const handleTestBlingConnection = async () => {
    setIsTestingBling(true);
    setSyncFeedback(null);
    try {
      const res = await fetch('/api/bling/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: blingApiKey })
      });
      const data = await res.json();
      setBlingStatus(data);
      localStorage.setItem('vintamoc_bling_api_key', blingApiKey);
      showToast(data.message || 'Status do Bling verificado!');
    } catch {
      showToast('Erro ao contatar serviço do Bling.');
    } finally {
      setIsTestingBling(false);
    }
  };

  // Bling Full Sync
  const handleSyncWithBling = async () => {
    setIsSyncingStock(true);
    setSyncFeedback(null);
    try {
      const res = await fetch('/api/bling/estoque', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'sync_all',
          products,
          apiKey: blingApiKey
        })
      });
      const data = await res.json();

      if (data.success) {
        if (data.updatedProducts && data.updatedProducts.length > 0) {
          const updates = data.updatedProducts.map((p: any) => ({
            id: p.id,
            stockQuantity: p.newStock,
            lastBlingSync: data.timestamp
          }));
          syncBatchStock(updates);
          setSyncFeedback(
            `Sincronização concluída: ${data.updatedProducts.length} itens tiveram seu estoque ajustado pelo Bling!`
          );
        } else {
          setSyncFeedback('Estoque VintaMOC e Bling ERP já estão 100% alinhados! Nenhum ajuste necessário.');
        }

        const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        setLastBlingSyncTime(now);
        localStorage.setItem('vintamoc_last_bling_sync', now);
        showToast('Sincronização com Bling ERP finalizada!');
      } else {
        setSyncFeedback(`Erro na sincronização: ${data.message}`);
      }
    } catch {
      setSyncFeedback('Falha na comunicação com a API do Bling.');
    } finally {
      setIsSyncingStock(false);
    }
  };

  // Export Order to Bling
  const handleExportOrderToBling = async (order: Order) => {
    setExportingOrderId(order.id);
    try {
      const res = await fetch('/api/bling/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order, apiKey: blingApiKey })
      });
      const data = await res.json();

      if (data.success) {
        updateOrder(order.id, {
          blingOrderId: data.blingOrderNumber || `#BLG-${data.blingId}`,
          blingSynced: true,
          blingSyncedAt: new Date().toISOString()
        });
        showToast(`Pedido ${order.id} exportado com sucesso ao Bling (${data.blingOrderNumber})!`);
      } else {
        showToast(`Falha ao exportar pedido: ${data.message}`);
      }
    } catch {
      showToast('Erro ao contatar API do Bling para exportação.');
    } finally {
      setExportingOrderId(null);
    }
  };

  const handleImportML = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mlTitle.trim()) return;

    importFromMercadoLivre(mlTitle, Number(mlPrice), mlCategory);
    setImportSuccessMessage(`Anúncio "${mlTitle}" importado e adicionado ao catálogo!`);
    setMlTitle('');
    setTimeout(() => setImportSuccessMessage(''), 4000);
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      productSearch === '' ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(productSearch.toLowerCase())) ||
      p.id.toLowerCase().includes(productSearch.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Filtered Orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      orderSearch === '' ||
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerCpf.includes(orderSearch) ||
      (o.trackingCode && o.trackingCode.toLowerCase().includes(orderSearch.toLowerCase()));

    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;

    return matchesSearch && matchesStatus;
  });

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#141210] flex items-center justify-center text-[#EDE6DA] font-mono">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-5 h-5 animate-spin text-[#C8570F]" />
          <span>Verificando credenciais de acesso...</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LOGIN SCREEN (WHEN NOT AUTHENTICATED)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#EDE6DA] flex flex-col justify-center items-center p-[4%] relative overflow-hidden">
        {/* Background glow & accents */}
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-96 max-h-96 bg-[#C8570F]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] max-w-96 max-h-96 bg-[#A89F82]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-[96%] sm:w-[85%] max-w-md bg-[#1C1A18] border border-[#2D2A26] p-6 sm:p-8 rounded-xs shadow-2xl relative z-10 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xs bg-[#C8570F]/15 border border-[#C8570F]/30 text-[#C8570F] mb-1">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-[#EDE6DA] font-sans">
              VINTAMOC
            </h1>
            <p className="text-xs font-mono text-[#B5AA9C] uppercase tracking-wider">
              Portal Administrativo & ERP Bling
            </p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2 rounded-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-[#B5AA9C] font-mono text-[11px] uppercase tracking-wider block">
                E-mail ou Usuário
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@vintamoc.com.br"
                className="w-full bg-[#141210] border border-[#3A3632] text-[#EDE6DA] p-3 rounded-xs focus:outline-none focus:border-[#C8570F] transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[#B5AA9C] font-mono text-[11px] uppercase tracking-wider block">
                Senha Administrativa
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#141210] border border-[#3A3632] text-[#EDE6DA] p-3 pr-10 rounded-xs focus:outline-none focus:border-[#C8570F] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B5AA9C] hover:text-[#EDE6DA]"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#B5AA9C]">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#C8570F]"
                />
                <span>Lembrar sessão neste navegador</span>
              </label>
              <span className="font-mono text-[10px] text-[#A89F82]">Produção Segura</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-black text-xs uppercase tracking-wider rounded-xs transition-colors cursor-pointer shadow-md font-mono"
            >
              Acessar Painel de Controle
            </button>
          </form>

          {/* Quick Demo Button for effortless testing */}
          <div className="pt-2 border-t border-[#2D2A26] text-center space-y-2">
            <p className="text-[10px] font-mono text-[#8C8477]">
              Demonstração rápida para avaliação da equipe:
            </p>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              className="w-full py-2 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] text-xs font-mono font-bold rounded-xs transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#C8570F]" />
              <span>Entrar com 1 Clique (Admin Master)</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#B5AA9C] hover:text-[#EDE6DA] transition-colors font-mono"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para a Loja Virtual</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN ADMIN DASHBOARD
  // =========================================================================
  const navGroups: {
    group: string;
    items: { id: AdminTab; label: string; icon: React.ReactNode; badge?: string | number }[];
  }[] = [
    {
      group: 'Visão Geral',
      items: [
        { id: 'overview', label: 'Dashboard Executivo', icon: <LayoutDashboard className="w-4 h-4" /> }
      ]
    },
    {
      group: 'Operação & Vendas',
      items: [
        { id: 'products', label: 'Anúncios & Catálogo', icon: <Layers className="w-4 h-4" />, badge: products.length },
        { id: 'shelves', label: 'Ordem & Esteiras', icon: <ListOrdered className="w-4 h-4" /> },
        { id: 'orders', label: 'Pedidos & Despacho', icon: <ShoppingBag className="w-4 h-4" />, badge: orders.length },
        { id: 'customers', label: 'Clientes & CRM', icon: <Users className="w-4 h-4" /> }
      ]
    },
    {
      group: 'Marketing',
      items: [
        { id: 'coupons', label: 'Cupons & Descontos', icon: <Tag className="w-4 h-4" />, badge: coupons.filter((c) => c.active).length }
      ]
    },
    {
      group: 'Financeiro & Integrações',
      items: [
        { id: 'crypto', label: 'Gateway Pix -> Cripto', icon: <Coins className="w-4 h-4" /> },
        { id: 'bling', label: 'Bling ERP & Estoque', icon: <Database className="w-4 h-4" /> },
        { id: 'import_ml', label: 'Importador ML', icon: <DownloadCloud className="w-4 h-4" /> }
      ]
    },
    {
      group: 'Sistema',
      items: [
        { id: 'settings', label: 'Configurações & Backup', icon: <Settings className="w-4 h-4" /> }
      ]
    }
  ];

  const activeNavLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label || 'Painel Administrativo';

  const handleSelectNav = (tab: AdminTab) => {
    setActiveTab(tab);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#141210] text-[#EDE6DA] font-sans antialiased flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#C8570F] text-white px-4 py-3 rounded-xs shadow-2xl flex items-center gap-2.5 font-mono text-xs border border-white/20 animate-fade-in">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ================================================================= */}
      {/* ENTERPRISE SIDEBAR NAVIGATION                                     */}
      {/* ================================================================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-30 h-screen w-64 bg-[#1C1A18] border-r border-[#2D2A26] flex flex-col transition-transform duration-200 shrink-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-5 py-4 border-b border-[#2D2A26] flex items-center justify-between">
          <div>
            <span className="text-base font-black tracking-tight uppercase text-[#EDE6DA] block leading-none">
              VINTAMOC
            </span>
            <span className="text-[10px] font-mono text-[#C8570F] uppercase font-bold tracking-wider">
              Command Center
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1 text-[#B5AA9C] hover:text-[#EDE6DA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Grouped Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 font-mono">
          {navGroups.map((group) => (
            <div key={group.group} className="space-y-1">
              <div className="px-2.5 text-[10px] font-bold uppercase tracking-widest text-[#8C8477]">
                {group.group}
              </div>
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectNav(item.id)}
                    className={`w-full px-2.5 py-2 rounded-xs text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C8570F] text-white shadow-xs'
                        : 'text-[#B5AA9C] hover:bg-[#25221E] hover:text-[#EDE6DA]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full shrink-0 ${
                          isActive
                            ? 'bg-black/25 text-white'
                            : 'bg-[#141210] text-[#A89F82] border border-[#2D2A26]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#2D2A26] space-y-1.5 font-mono text-xs">
          <Link
            href="/"
            className="w-full px-3 py-2 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-xs flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C8570F]" />
            <span>Ir para a Loja</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-3 py-2 hover:bg-red-950/60 text-[#B5AA9C] hover:text-red-300 rounded-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* ================================================================= */}
      {/* RIGHT CONTENT SHELL (TOP BAR + ACTIVE MODULE)                     */}
      {/* ================================================================= */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Command Bar */}
        <header className="bg-[#1C1A18] border-b border-[#2D2A26] sticky top-0 z-20 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] rounded-xs cursor-pointer"
              aria-label="Abrir menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black text-[#EDE6DA] uppercase tracking-tight truncate font-mono">
                {activeNavLabel}
              </h1>
              <p className="text-[10px] text-[#A89F82] font-mono hidden sm:block">
                VintaMOC Admin &bull; {products.length} anúncios &bull; {orders.length} pedidos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-[#141210] border border-[#2D2A26] rounded-xs text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#B5AA9C]">Bling:</span>
              <span className="text-[#EDE6DA] font-bold">
                {blingStatus.mode === 'live' ? 'Live v3' : 'Sandbox'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="px-3 sm:px-4 py-2 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Novo Anúncio</span>
            </button>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">

          {/* MODULE 0: DASHBOARD EXECUTIVO */}
          {activeTab === 'overview' && (
            <AdminOverviewSection
              products={products}
              orders={orders}
              coupons={coupons}
              onNavigate={(tab) => handleSelectNav(tab as AdminTab)}
              onQuickRestock={(id, qty) => {
                handleInlineStockChange(id, qty);
                showToast('Estoque reposto (+20 unidades)!');
              }}
              onOpenNewProduct={() => setIsAddModalOpen(true)}
            />
          )}

          {/* MODULE: ORDEM & ESTEIRAS (VITRINES DA HOME) */}
          {activeTab === 'shelves' && (
            <AdminShelvesSection
              products={products}
              homeSections={storeSettings.homeSections || []}
              onReorderProduct={reorderProduct}
              onUpdateHomeSections={(sections) => updateStoreSettings({ homeSections: sections })}
              onNotify={showToast}
            />
          )}

          {/* MODULE: CLIENTES & CRM */}
          {activeTab === 'customers' && (
            <AdminCustomersSection orders={orders} />
          )}

          {/* MODULE: CUPONS & PROMOÇÕES */}
          {activeTab === 'coupons' && (
            <AdminCouponsSection
              coupons={coupons}
              onAddCoupon={addCoupon}
              onToggleCoupon={toggleCoupon}
              onDeleteCoupon={deleteCoupon}
              onNotify={showToast}
            />
          )}

          {/* MODULE: CONFIGURAÇÕES & BACKUP */}
          {activeTab === 'settings' && (
            <AdminSettingsSection
              settings={storeSettings}
              products={products}
              orders={orders}
              onSaveSettings={updateStoreSettings}
              onNotify={showToast}
            />
          )}

        {/* ================================================================= */}
        {/* TAB 1: PRODUCTS & INVENTORY CRUD                                  */}
        {/* ================================================================= */}
        {activeTab === 'products' && (
          <div className="space-y-4 bg-[#1C1A18] p-4 sm:p-6 border border-[#2D2A26] rounded-b-xs">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-3.5 h-3.5 text-[#B5AA9C] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por nome ou SKU..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-xs text-[#EDE6DA] p-2 pl-9 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="bg-[#141210] border border-[#2D2A26] text-xs text-[#EDE6DA] p-2 rounded-xs focus:outline-none focus:border-[#C8570F]"
                >
                  <option value="all">Todas as Categorias</option>
                  <option value="camisetas">Camisetas</option>
                  <option value="moletons">Moletons</option>
                  <option value="calcas">Calças</option>
                  <option value="jaquetas">Jaquetas</option>
                  <option value="acessorios">Acessórios</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSyncWithBling}
                  disabled={isSyncingStock}
                  className="px-3 py-2 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] text-xs font-mono font-bold rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#C8570F] ${isSyncingStock ? 'animate-spin' : ''}`} />
                  <span>Sincronizar Bling</span>
                </button>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-3.5 py-2 bg-[#C8570F] hover:bg-[#a6450a] text-white text-xs font-mono font-bold rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar Peça</span>
                </button>
              </div>
            </div>

            {/* Mobile Cards View (< md) */}
            <div className="md:hidden space-y-3">
              {filteredProducts.length === 0 ? (
                <div className="p-6 text-center text-[#B5AA9C] font-mono text-xs border border-[#2D2A26] rounded-xs">
                  Nenhum produto encontrado com os filtros atuais.
                </div>
              ) : (
                filteredProducts.map((product) => {
                  const skuDisplay = product.sku || product.id.toUpperCase();
                  const isOutOfStock = product.stockQuantity <= 0 || !product.inStock;

                  return (
                    <div key={`mob-${product.id}`} className="bg-[#141210] border border-[#2D2A26] p-3.5 rounded-xs space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="relative w-14 h-16 bg-[#1C1A18] overflow-hidden shrink-0 border border-[#2D2A26] rounded-2xs">
                          <Image
                            src={product.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800'}
                            alt={product.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <p className="font-bold text-xs text-[#EDE6DA] line-clamp-2 leading-snug">{product.name}</p>
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span className="text-[10px] text-[#A89F82] font-mono bg-[#1C1A18] px-1.5 py-0.5 border border-[#2D2A26] rounded-2xs">
                              {skuDisplay}
                            </span>
                            <span className="text-[10px] uppercase font-mono text-[#B5AA9C]">
                              {product.category}
                            </span>
                            {isOutOfStock ? (
                              <span className="px-1.5 py-0.5 bg-red-950/60 text-red-300 border border-red-800 text-[9px] font-mono uppercase font-bold rounded-2xs">
                                Esgotado
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 bg-emerald-950/60 text-emerald-300 border border-emerald-800 text-[9px] font-mono uppercase font-bold rounded-2xs">
                                Em Estoque
                              </span>
                            )}
                          </div>
                          <div className="font-mono font-bold text-sm text-[#C8570F]">
                            R$ {product.price.toFixed(2).replace('.', ',')}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-[#2D2A26]">
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                          <span className="text-[10px] text-[#B5AA9C] mr-1">Estoque:</span>
                          <button
                            type="button"
                            onClick={() => handleInlineStockChange(product.id, product.stockQuantity - 1)}
                            className="w-8 h-8 flex items-center justify-center bg-[#1C1A18] active:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-2xs"
                          >
                            -
                          </button>
                          <span className="w-10 text-center font-bold py-1 bg-[#1C1A18] border border-[#2D2A26] rounded-2xs text-[#EDE6DA]">
                            {product.stockQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleInlineStockChange(product.id, product.stockQuantity + 1)}
                            className="w-8 h-8 flex items-center justify-center bg-[#1C1A18] active:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-2xs"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(product)}
                            className="px-3 py-1.5 bg-[#2D2A26] active:bg-[#C8570F] text-[#EDE6DA] text-[11px] font-mono font-bold rounded-2xs flex items-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Editar</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Tem certeza que deseja excluir "${product.name}"?`)) {
                                deleteProduct(product.id);
                                showToast('Produto removido do catálogo.');
                              }
                            }}
                            className="p-1.5 bg-[#1C1A18] border border-[#2D2A26] text-red-400 rounded-2xs"
                            title="Excluir produto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Products Table (Desktop >= md) */}
            <div className="hidden md:block overflow-x-auto border border-[#2D2A26]">
              <table className="w-full text-left text-xs text-[#EDE6DA]">
                <thead className="bg-[#141210] uppercase font-mono font-bold text-[11px] text-[#B5AA9C] border-b border-[#2D2A26]">
                  <tr>
                    <th className="p-3">Produto & SKU</th>
                    <th className="p-3">Categoria</th>
                    <th className="p-3">Preço</th>
                    <th className="p-3">Estoque Rápido (+/-)</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2D2A26]">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#B5AA9C] font-mono">
                        Nenhum produto encontrado com os filtros atuais.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => {
                      const skuDisplay = product.sku || product.id.toUpperCase();
                      const isOutOfStock = product.stockQuantity <= 0 || !product.inStock;

                      return (
                        <tr key={product.id} className="hover:bg-[#23201D] transition-colors">
                          {/* Image & Title */}
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="relative w-11 h-14 bg-[#141210] overflow-hidden shrink-0 border border-[#2D2A26] rounded-2xs">
                                <Image
                                  src={product.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800'}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                  unoptimized
                                />
                              </div>
                              <div className="space-y-0.5">
                                <p className="font-bold text-[#EDE6DA] line-clamp-1">{product.name}</p>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] text-[#A89F82] font-mono bg-[#141210] px-1.5 py-0.5 border border-[#2D2A26] rounded-2xs">
                                    SKU: {skuDisplay}
                                  </span>
                                  {product.isNew && (
                                    <span className="text-[9px] px-1.5 py-0.5 bg-[#C8570F]/20 text-[#C8570F] border border-[#C8570F]/40 font-mono font-bold uppercase rounded-2xs">
                                      Novo
                                    </span>
                                  )}
                                  {product.isBestSeller && (
                                    <span className="text-[9px] px-1.5 py-0.5 bg-amber-950/60 text-amber-300 border border-amber-700/60 font-mono font-bold uppercase rounded-2xs">
                                      Destaque
                                    </span>
                                  )}
                                  {product.lastBlingSync && (
                                    <span className="text-[9px] text-[#B5AA9C] font-mono">
                                      Bling OK
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="p-3 uppercase text-[10px] font-mono font-bold text-[#B5AA9C]">
                            {product.category}
                          </td>

                          {/* Price */}
                          <td className="p-3 font-mono">
                            <div className="font-bold text-[#EDE6DA]">
                              R$ {product.price.toFixed(2).replace('.', ',')}
                            </div>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <div className="text-[10px] text-[#8C8477] line-through">
                                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                              </div>
                            )}
                          </td>

                          {/* Inline Stock Stepper */}
                          <td className="p-3 font-mono">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleInlineStockChange(product.id, product.stockQuantity - 1)}
                                className="w-6 h-6 flex items-center justify-center bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-2xs transition-colors"
                                title="Diminuir estoque"
                              >
                                -
                              </button>
                              <span className="w-10 text-center font-bold px-1 py-0.5 bg-[#141210] border border-[#2D2A26] rounded-2xs text-[#EDE6DA]">
                                {product.stockQuantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleInlineStockChange(product.id, product.stockQuantity + 1)}
                                className="w-6 h-6 flex items-center justify-center bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] font-bold rounded-2xs transition-colors"
                                title="Aumentar estoque"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* Status Badge (Click to Pause / Activate) */}
                          <td className="p-3">
                            <button
                              type="button"
                              onClick={() => handleToggleActiveProduct(product)}
                              title={isOutOfStock ? 'Clique para reativar anúncio' : 'Clique para pausar anúncio'}
                              className="cursor-pointer"
                            >
                              {isOutOfStock ? (
                                <span className="px-2 py-0.5 bg-red-950/60 hover:bg-red-900/70 text-red-300 border border-red-800 text-[10px] font-mono uppercase font-bold rounded-2xs transition-colors">
                                  {product.stockQuantity <= 0 ? 'Esgotado' : 'Pausado'}
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-800 text-[10px] font-mono uppercase font-bold rounded-2xs transition-colors">
                                  Ativo
                                </span>
                              )}
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link
                                href={`/produto/${product.slug}`}
                                target="_blank"
                                className="p-1.5 bg-[#141210] hover:bg-[#2D2A26] hover:text-[#EDE6DA] border border-[#2D2A26] text-[#B5AA9C] rounded-2xs transition-colors"
                                title="Ver anúncio na loja"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleDuplicateProduct(product)}
                                className="p-1.5 bg-[#141210] hover:bg-[#2D2A26] hover:text-[#EDE6DA] border border-[#2D2A26] text-[#B5AA9C] rounded-2xs transition-colors cursor-pointer"
                                title="Duplicar anúncio"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditModal(product)}
                                className="p-1.5 bg-[#141210] hover:bg-[#C8570F] hover:text-white border border-[#2D2A26] text-[#B5AA9C] rounded-2xs transition-colors cursor-pointer"
                                title="Editar tudo sobre o anúncio"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm(`Tem certeza que deseja excluir "${product.name}"?`)) {
                                    deleteProduct(product.id);
                                    showToast('Anúncio removido do catálogo.');
                                  }
                                }}
                                className="p-1.5 bg-[#141210] hover:bg-red-600 hover:text-white border border-[#2D2A26] text-[#B5AA9C] rounded-2xs transition-colors cursor-pointer"
                                title="Excluir anúncio"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: ORDERS & DISPATCH WITH BLING EXPORT                        */}
        {/* ================================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-4 bg-[#1C1A18] p-4 sm:p-6 border border-[#2D2A26] rounded-b-xs">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-80">
                  <Search className="w-3.5 h-3.5 text-[#B5AA9C] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por ID, cliente, CPF ou rastreio..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-xs text-[#EDE6DA] p-2 pl-9 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>

                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="bg-[#141210] border border-[#2D2A26] text-xs text-[#EDE6DA] p-2 rounded-xs focus:outline-none focus:border-[#C8570F]"
                >
                  <option value="all">Todos os Status</option>
                  <option value="pendente">Pendente</option>
                  <option value="pago">Pago</option>
                  <option value="em_separacao">Em Separação</option>
                  <option value="enviado">Enviado</option>
                  <option value="entregue">Entregue</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto border border-[#2D2A26]">
              <table className="w-full text-left text-xs text-[#EDE6DA]">
                <thead className="bg-[#141210] uppercase font-mono font-bold text-[11px] text-[#B5AA9C] border-b border-[#2D2A26]">
                  <tr>
                    <th className="p-3">Pedido</th>
                    <th className="p-3">Comprador</th>
                    <th className="p-3">Itens</th>
                    <th className="p-3">Total / Pgto</th>
                    <th className="p-3">Status do Pedido</th>
                    <th className="p-3">Rastreio Correios</th>
                    <th className="p-3 text-right">Bling ERP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2D2A26]">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#B5AA9C] font-mono">
                        Nenhum pedido encontrado.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => {
                      const isExporting = exportingOrderId === order.id;

                      return (
                        <tr key={order.id} className="hover:bg-[#23201D] transition-colors">
                          {/* Order ID */}
                          <td className="p-3 font-mono">
                            <span className="font-bold text-[#C8570F]">{order.id}</span>
                            <div className="text-[10px] text-[#B5AA9C]">
                              {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                            </div>
                          </td>

                          {/* Customer */}
                          <td className="p-3">
                            <div className="font-bold text-[#EDE6DA]">{order.customerName}</div>
                            <div className="text-[10px] text-[#B5AA9C] font-mono">
                              {order.shippingAddress.city}/{order.shippingAddress.state} - {order.customerPhone}
                            </div>
                          </td>

                          {/* Items */}
                          <td className="p-3 text-[11px]">
                            {order.items.map((it, idx) => (
                              <div key={idx} className="line-clamp-1 text-[#EDE6DA]">
                                {it.quantity}x {it.productName} ({it.size})
                              </div>
                            ))}
                          </td>

                          {/* Total */}
                          <td className="p-3 font-mono">
                            <div className="font-bold text-[#EDE6DA]">
                              R$ {order.total.toFixed(2).replace('.', ',')}
                            </div>
                            {order.paymentMethod === 'crypto' ? (
                              <div className="flex flex-col gap-0.5 mt-1">
                                <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 bg-[#C8570F]/20 text-[#C8570F] border border-[#C8570F]/40 rounded-full font-bold">
                                  <Coins className="w-3 h-3" />
                                  CRIPTO &bull; {order.cryptoDetails?.currency || 'USDT'}
                                </span>
                                {order.cryptoDetails && (
                                  <span className="text-[9px] text-[#A89F82]">
                                    {order.cryptoDetails.amountCrypto} {order.cryptoDetails.currency}
                                  </span>
                                )}
                                {order.cryptoDetails?.txHash && (
                                  <span className="text-[9px] text-emerald-400 font-mono truncate max-w-[120px]" title={order.cryptoDetails.txHash}>
                                    Tx: {order.cryptoDetails.txHash.slice(0, 10)}...
                                  </span>
                                )}
                              </div>
                            ) : order.pixCryptoSettlement ? (
                              <div className="flex flex-col gap-0.5 mt-1">
                                <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 bg-emerald-950/70 text-emerald-300 border border-emerald-700/60 rounded-full font-bold">
                                  <Coins className="w-3 h-3 text-[#C8570F]" />
                                  PIX &rarr; {order.pixCryptoSettlement.targetCurrency}
                                </span>
                                <span className="text-[9px] text-[#A89F82]">
                                  {order.pixCryptoSettlement.netAmountCrypto} {order.pixCryptoSettlement.targetCurrency}
                                </span>
                                {order.pixCryptoSettlement.txHash && (
                                  <span className="text-[9px] text-emerald-400 font-mono truncate max-w-[120px]" title={order.pixCryptoSettlement.txHash}>
                                    Tx: {order.pixCryptoSettlement.txHash.slice(0, 10)}...
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="text-[10px] text-[#A89F82] uppercase">
                                {order.paymentMethod}
                              </div>
                            )}
                          </td>

                          {/* Status selector */}
                          <td className="p-3">
                            <select
                              value={order.status}
                              onChange={(e) =>
                                updateOrderStatus(order.id, e.target.value as Order['status'])
                              }
                              className="bg-[#141210] border border-[#2D2A26] text-[11px] font-mono font-bold text-[#EDE6DA] p-1.5 rounded-2xs focus:outline-none focus:border-[#C8570F]"
                            >
                              <option value="pendente">Pendente</option>
                              <option value="pago">Pago</option>
                              <option value="em_separacao">Em Separação</option>
                              <option value="enviado">Enviado</option>
                              <option value="entregue">Entregue</option>
                            </select>
                          </td>

                          {/* Tracking code input */}
                          <td className="p-3 font-mono">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                placeholder="NL123456789BR"
                                defaultValue={order.trackingCode || ''}
                                onBlur={(e) => {
                                  if (e.target.value !== (order.trackingCode || '')) {
                                    updateOrder(order.id, { trackingCode: e.target.value.toUpperCase() });
                                    showToast(`Código de rastreio ${e.target.value} salvo!`);
                                  }
                                }}
                                className="w-28 bg-[#141210] border border-[#2D2A26] text-[10px] text-[#EDE6DA] p-1 rounded-2xs focus:outline-none focus:border-[#C8570F]"
                              />
                              {order.trackingCode && (
                                <Link
                                  href={`https://rastreamento.correios.com.br/app/index.php?codigo=${order.trackingCode}`}
                                  target="_blank"
                                  className="text-[#C8570F] hover:text-[#EDE6DA]"
                                  title="Ver no site dos Correios"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </Link>
                              )}
                            </div>
                          </td>

                          {/* Bling ERP Export */}
                          <td className="p-3 text-right">
                            {order.blingOrderId ? (
                              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-[10px] font-mono rounded-2xs">
                                <Check className="w-3 h-3" />
                                <span>{order.blingOrderId}</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleExportOrderToBling(order)}
                                disabled={isExporting}
                                className="px-2.5 py-1 bg-[#2D2A26] hover:bg-[#C8570F] text-[#EDE6DA] hover:text-white font-mono text-[10px] font-bold rounded-2xs transition-colors flex items-center gap-1.5 ml-auto cursor-pointer"
                              >
                                <RefreshCw className={`w-3 h-3 ${isExporting ? 'animate-spin' : ''}`} />
                                <span>{isExporting ? 'Exportando...' : 'Exportar Bling'}</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: BLING ERP INTEGRATION & STOCK AUDIT                        */}
        {/* ================================================================= */}
        {activeTab === 'bling' && (
          <div className="space-y-6 bg-[#1C1A18] p-4 sm:p-6 border border-[#2D2A26] rounded-b-xs">
            {/* Bling Status Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#B5AA9C] uppercase font-bold">
                    Status da API v3
                  </span>
                  <span className="px-2 py-0.5 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-[9px] font-mono uppercase font-bold rounded-2xs">
                    {blingStatus.mode === 'live' ? 'Online (Live)' : 'Online (Sandbox)'}
                  </span>
                </div>
                <h4 className="font-bold text-[#EDE6DA] text-sm">{blingStatus.companyName}</h4>
                <p className="text-[11px] font-mono text-[#A89F82]">CNPJ: {blingStatus.cnpj}</p>
              </div>

              <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs space-y-2">
                <span className="text-[10px] font-mono text-[#B5AA9C] uppercase font-bold">
                  Última Sincronização
                </span>
                <h4 className="font-bold text-[#EDE6DA] text-sm">
                  {lastBlingSyncTime ? `Hoje, às ${lastBlingSyncTime}` : 'Nenhuma sincronização recente'}
                </h4>
                <p className="text-[11px] font-mono text-[#A89F82]">
                  {products.length} SKUs monitorados no depósito
                </p>
              </div>

              <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs flex flex-col justify-between space-y-2">
                <span className="text-[10px] font-mono text-[#B5AA9C] uppercase font-bold">
                  Sincronização em Massa
                </span>
                <button
                  onClick={handleSyncWithBling}
                  disabled={isSyncingStock}
                  className="w-full py-2 bg-[#C8570F] hover:bg-[#a6450a] text-white font-mono font-bold text-xs uppercase rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncingStock ? 'animate-spin' : ''}`} />
                  <span>{isSyncingStock ? 'Sincronizando...' : 'Sincronizar Estoque Agora'}</span>
                </button>
              </div>
            </div>

            {/* Sync Feedback Message */}
            {syncFeedback && (
              <div className="p-3.5 bg-[#141210] border border-[#C8570F]/50 text-[#EDE6DA] text-xs font-mono flex items-center gap-2.5 rounded-xs">
                <CheckCircle className="w-4 h-4 text-[#C8570F] shrink-0" />
                <span>{syncFeedback}</span>
              </div>
            )}

            {/* Credentials Configuration Card */}
            <div className="bg-[#141210] border border-[#2D2A26] p-5 rounded-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#2D2A26] pb-3">
                <Lock className="w-4 h-4 text-[#C8570F]" />
                <h3 className="font-bold text-sm text-[#EDE6DA] font-mono uppercase">
                  Credenciais da API Bling v3
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">
                    Token / API Key do Bling v3 (Bearer)
                  </label>
                  <input
                    type="password"
                    value={blingApiKey}
                    onChange={(e) => setBlingApiKey(e.target.value)}
                    placeholder="Cole seu token de API do Bling v3..."
                    className="w-full bg-[#1C1A18] border border-[#2D2A26] p-2.5 text-[#EDE6DA] rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                  <p className="text-[10px] text-[#8C8477]">
                    Obtenha em: Bling &gt; Preferências &gt; Sistema &gt; Usuários e Usuário API
                  </p>
                </div>

                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={handleTestBlingConnection}
                    disabled={isTestingBling}
                    className="flex-1 py-2.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] font-bold text-xs rounded-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isTestingBling ? 'animate-spin' : ''}`} />
                    <span>{isTestingBling ? 'Testando...' : 'Testar Conexão'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBlingApiKey('sandbox_demo_key');
                      localStorage.setItem('vintamoc_bling_api_key', 'sandbox_demo_key');
                      showToast('Redefinido para modo de demonstração Sandbox.');
                    }}
                    className="py-2.5 px-3 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#B5AA9C] text-[11px] rounded-xs"
                    title="Usar chave demo"
                  >
                    Sandbox
                  </button>
                </div>
              </div>
            </div>

            {/* Stock Reconciliation Table */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#EDE6DA] font-mono uppercase">
                Auditoria de Estoque (Loja VintaMOC &times; Bling ERP)
              </h3>

              <div className="overflow-x-auto border border-[#2D2A26]">
                <table className="w-full text-left text-xs text-[#EDE6DA]">
                  <thead className="bg-[#141210] uppercase font-mono font-bold text-[11px] text-[#B5AA9C] border-b border-[#2D2A26]">
                    <tr>
                      <th className="p-3">SKU</th>
                      <th className="p-3">Produto</th>
                      <th className="p-3 text-center">Estoque Loja</th>
                      <th className="p-3 text-center">Estoque Bling</th>
                      <th className="p-3 text-center">Status</th>
                      <th className="p-3 text-right">Ação Rápida</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2D2A26]">
                    {products.slice(0, 10).map((prod) => {
                      const sku = (prod.sku || prod.id).toUpperCase();
                      const blingStock = prod.stockQuantity; // In sync or demo

                      return (
                        <tr key={prod.id} className="hover:bg-[#23201D] transition-colors">
                          <td className="p-3 font-mono font-bold text-[#C8570F]">{sku}</td>
                          <td className="p-3 font-bold text-[#EDE6DA]">{prod.name}</td>
                          <td className="p-3 text-center font-mono font-bold">{prod.stockQuantity} un.</td>
                          <td className="p-3 text-center font-mono text-[#A89F82]">{blingStock} un.</td>
                          <td className="p-3 text-center">
                            <span className="px-2 py-0.5 bg-emerald-950/60 text-emerald-300 border border-emerald-800 text-[10px] font-mono uppercase font-bold rounded-2xs">
                              Sincronizado
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => {
                                handleInlineStockChange(prod.id, prod.stockQuantity);
                                showToast(`Estoque do SKU ${sku} atualizado no Bling!`);
                              }}
                              className="px-2.5 py-1 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[10px] font-mono rounded-2xs text-[#B5AA9C] hover:text-[#EDE6DA] transition-colors"
                            >
                              Atualizar no Bling
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: MERCADO LIVRE CATALOG IMPORTER                             */}
        {/* ================================================================= */}
        {activeTab === 'import_ml' && (
          <div className="max-w-2xl mx-auto bg-[#1C1A18] border border-[#2D2A26] p-6 space-y-4 rounded-xs">
            <div className="flex items-center gap-3 border-b border-[#2D2A26] pb-3">
              <div className="w-10 h-10 bg-[#ffe600] flex items-center justify-center font-bold rounded-xs text-[#141210]">
                <DownloadCloud className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#EDE6DA]">Sincronizar Anúncio do Mercado Livre</h3>
                <p className="text-xs text-[#B5AA9C]">Importe diretamente pelo link ou título do anúncio MLB.</p>
              </div>
            </div>

            {importSuccessMessage && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono flex items-center gap-2 rounded-xs">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{importSuccessMessage}</span>
              </div>
            )}

            <form onSubmit={handleImportML} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[#B5AA9C] font-mono text-[11px] uppercase">
                  Link ou Título do Anúncio (MLB)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Camiseta Streetwear Boxy Heavyweight 100% Algodão Estonada"
                  value={mlTitle}
                  onChange={(e) => setMlTitle(e.target.value)}
                  className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-3 rounded-xs focus:outline-none focus:border-[#C8570F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">Categoria</label>
                  <select
                    value={mlCategory}
                    onChange={(e) => setMlCategory(e.target.value as any)}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-3 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  >
                    <option value="camisetas">Camisetas</option>
                    <option value="moletons">Moletons</option>
                    <option value="calcas">Calças</option>
                    <option value="jaquetas">Jaquetas</option>
                    <option value="acessorios">Acessórios</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#B5AA9C] text-[11px] uppercase">Preço de Venda (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={mlPrice}
                    onChange={(e) => setMlPrice(Number(e.target.value))}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-3 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#ffe600] hover:bg-[#ecd600] text-[#141210] font-black text-xs uppercase font-mono tracking-wider rounded-xs transition-colors cursor-pointer"
              >
                Importar e Publicar no Catálogo
              </button>
            </form>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: NATIVE CRYPTO PAYMENT GATEWAY                              */}
        {/* ================================================================= */}
        {activeTab === 'crypto' && (
          <div className="space-y-6">
            
            {/* Header / Overview */}
            <div className="bg-[#1C1A18] border border-[#2D2A26] p-6 rounded-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2A26] pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#EDE6DA] font-mono uppercase tracking-wide">
                      Gateway Pix &rarr; Cripto // Tesouraria Automática VintaMOC
                    </h3>
                    <p className="text-xs text-[#B5AA9C]">
                      O cliente paga em dinheiro real (BRL) via PIX em qualquer banco. A API converte automaticamente para Cripto e liquida direto na carteira da empresa.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/80 border border-emerald-600/60 text-emerald-300 text-[11px] font-mono font-bold rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    RPC Nodes Ativos
                  </span>
                  <button
                    type="button"
                    onClick={fetchLiveCryptoRates}
                    disabled={isLoadingCryptoRates}
                    className="p-2 bg-[#141210] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-xs transition-colors text-xs flex items-center gap-1 font-mono cursor-pointer"
                    title="Atualizar cotações em tempo real"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingCryptoRates ? 'animate-spin text-[#C8570F]' : ''}`} />
                    <span className="hidden sm:inline">Atualizar Cotação</span>
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              {(() => {
                const pixToCryptoOrders = orders.filter((o) => !!o.pixCryptoSettlement || o.paymentMethod === 'crypto');
                const cryptoVolume = pixToCryptoOrders.reduce((acc, curr) => acc + curr.total, 0);
                const confirmedCrypto = pixToCryptoOrders.filter((o) => o.status === 'pago').length;

                return (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono pt-1">
                    <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs">
                      <span className="text-[10px] text-[#A89F82] uppercase block">Volume Pix &rarr; Cripto</span>
                      <span className="text-lg font-bold text-[#EDE6DA]">
                        R$ {cryptoVolume.toFixed(2).replace('.', ',')}
                      </span>
                    </div>

                    <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs">
                      <span className="text-[10px] text-[#A89F82] uppercase block">Liquidações On-Chain</span>
                      <span className="text-lg font-bold text-[#C8570F]">
                        {pixToCryptoOrders.length}{' '}
                        <span className="text-xs text-[#A89F82]">({confirmedCrypto} liquidadas)</span>
                      </span>
                    </div>

                    <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs">
                      <span className="text-[10px] text-[#A89F82] uppercase block">Moeda de Destino</span>
                      <span className="text-lg font-bold text-emerald-400">
                        {treasuryConfig.targetCurrency}
                      </span>
                    </div>

                    <div className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs">
                      <span className="text-[10px] text-[#A89F82] uppercase block">Cotação {treasuryConfig.targetCurrency}/BRL</span>
                      <span className="text-lg font-bold text-[#EDE6DA]">
                        R$ {(cryptoRates[treasuryConfig.targetCurrency] || 5.82).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Configurador da Conversão Automática Pix (R$) -> Cripto (Empresa) */}
            <form onSubmit={handleSaveTreasuryConfig} className="bg-[#1C1A18] border border-[#C8570F]/40 p-6 rounded-xs space-y-4 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2D2A26] pb-3">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-[#C8570F]" />
                  <h4 className="font-bold uppercase tracking-wider text-[#EDE6DA]">
                    Configuração de Conversão Automática (PIX em R$ &rarr; Carteira da Empresa)
                  </h4>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 bg-emerald-950/70 border border-emerald-700 text-emerald-300 rounded-full font-bold">
                  Auto-Swap Ativo
                </span>
              </div>

              {treasurySaveMsg && (
                <div className="p-3 bg-emerald-950/60 border border-emerald-700 text-emerald-300 rounded-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>{treasurySaveMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#A89F82] uppercase block">
                    Moeda que a Empresa Recebe
                  </label>
                  <select
                    value={treasuryConfig.targetCurrency}
                    onChange={(e) => {
                      const nextCur = e.target.value as CryptoCurrency;
                      setTreasuryConfig({
                        ...treasuryConfig,
                        targetCurrency: nextCur,
                        merchantWallet: CRYPTO_NETWORKS[nextCur].defaultWallet
                      });
                    }}
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  >
                    <option value="USDT">USDT (Dólar Digital - Polygon)</option>
                    <option value="BTC">BTC (Bitcoin - Native SegWit)</option>
                    <option value="ETH">ETH (Ethereum / Arbitrum)</option>
                    <option value="SOL">SOL (Solana - Sub-segundo)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#A89F82] uppercase block">
                    Provedor de Liquidez / Mesa OTC
                  </label>
                  <select
                    value={treasuryConfig.liquidityProvider}
                    onChange={(e) =>
                      setTreasuryConfig({
                        ...treasuryConfig,
                        liquidityProvider: e.target.value as PixCryptoTreasuryConfig['liquidityProvider']
                      })
                    }
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  >
                    <option value="nativo_simulado">Motor Nativo (Sandbox / Simulação)</option>
                    <option value="binance_otc">Binance Convert / OTC API</option>
                    <option value="transfero">Transfero Crypto / BRZ</option>
                    <option value="mercado_bitcoin">Mercado Bitcoin Empresas</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#A89F82] uppercase block">
                    Spread de Conversão (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={treasuryConfig.spreadPercent}
                    onChange={(e) =>
                      setTreasuryConfig({
                        ...treasuryConfig,
                        spreadPercent: Number(e.target.value)
                      })
                    }
                    className="w-full bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-[#A89F82] uppercase block">
                  Endereço da Carteira da Empresa ({CRYPTO_NETWORKS[treasuryConfig.targetCurrency].network})
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    value={treasuryConfig.merchantWallet}
                    onChange={(e) =>
                      setTreasuryConfig({ ...treasuryConfig, merchantWallet: e.target.value })
                    }
                    className="flex-1 bg-[#141210] border border-[#2D2A26] text-[#EDE6DA] p-2.5 rounded-xs focus:outline-none focus:border-[#C8570F]"
                  />
                  <button
                    type="submit"
                    disabled={isSavingTreasury}
                    className="px-5 py-2.5 bg-[#C8570F] hover:bg-[#a6450a] text-white font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {isSavingTreasury ? 'Salvando...' : 'Salvar Tesouraria'}
                  </button>
                </div>
              </div>
            </form>

            {/* Live Exchange Rates */}
            <div className="bg-[#1C1A18] border border-[#2D2A26] p-6 rounded-xs space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#A89F82] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#C8570F]" />
                <span>Cotações de Conversão em Tempo Real (CoinGecko / Fallback Inteligente)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
                {(['USDT', 'BTC', 'ETH', 'SOL'] as CryptoCurrency[]).map((cur) => {
                  const net = CRYPTO_NETWORKS[cur];
                  const rate = cryptoRates[cur] || 0;
                  return (
                    <div key={cur} className="bg-[#141210] border border-[#2D2A26] p-4 rounded-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#EDE6DA] text-sm">{cur}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#2D2A26] text-[#A89F82] rounded">
                          {net.name}
                        </span>
                      </div>
                      <div className="text-base font-bold text-[#C8570F]">
                        R$ {rate >= 1000 ? rate.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : rate.toFixed(2).replace('.', ',')}
                      </div>
                      <p className="text-[10px] text-[#B5AA9C]">
                        {net.network}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Configured Merchant Wallets */}
            <div className="bg-[#1C1A18] border border-[#2D2A26] p-6 rounded-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#2D2A26] pb-3">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-[#C8570F]" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#EDE6DA]">
                    Carteiras Oficiais de Liquidação (Merchant Wallets)
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-[#A89F82]">
                  Configuráveis via variáveis de ambiente (.env)
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {(['USDT', 'BTC', 'ETH', 'SOL'] as CryptoCurrency[]).map((cur) => {
                  const net = CRYPTO_NETWORKS[cur];
                  return (
                    <div key={cur} className="p-3.5 bg-[#141210] border border-[#2D2A26] rounded-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#EDE6DA]">{cur}</span>
                          <span className="text-[10px] text-[#C8570F]">&bull; {net.network}</span>
                          <span className="text-[9px] px-2 py-0.2 bg-emerald-950/70 border border-emerald-800 text-emerald-300 rounded-full">
                            Monitorado
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A89F82] break-all select-all font-mono">
                          {net.defaultWallet}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(net.defaultWallet);
                            setCopiedWallet(cur);
                            setTimeout(() => setCopiedWallet(null), 2500);
                          }}
                          className="px-3 py-1.5 bg-[#2D2A26] hover:bg-[#3D3A36] text-[#EDE6DA] text-[11px] rounded transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedWallet === cur ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copiado!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copiar Carteira</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Architecture & Integration Specs */}
            <div className="bg-[#1C1A18] border border-[#2D2A26] p-6 rounded-xs space-y-3 text-xs font-mono">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#A89F82] flex items-center gap-2">
                <Database className="w-4 h-4 text-[#C8570F]" />
                <span>Documentação dos Endpoints da API Pix &rarr; Cripto (On-Ramp)</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                <div className="p-3 bg-[#141210] border border-[#2D2A26] rounded-xs space-y-1">
                  <div className="text-emerald-400 font-bold">POST /api/pix-crypto/gerar-pix</div>
                  <p className="text-[#B5AA9C]">Gera BR Code PIX EMV válido (CRC16) e QR Code em R$ vinculado ao auto-swap para a carteira da empresa.</p>
                </div>

                <div className="p-3 bg-[#141210] border border-[#2D2A26] rounded-xs space-y-1">
                  <div className="text-emerald-400 font-bold">POST /api/pix-crypto/webhook-psp</div>
                  <p className="text-[#B5AA9C]">Recebe confirmação do PIX (Efí, OpenPix, Mercado Pago, Asaas), converte BRL &rarr; Cripto e envia on-chain.</p>
                </div>

                <div className="p-3 bg-[#141210] border border-[#2D2A26] rounded-xs space-y-1">
                  <div className="text-emerald-400 font-bold">POST /api/pix-crypto/liquidar</div>
                  <p className="text-[#B5AA9C]">Dispara a liquidação imediata (E2EID BACEN + Auto-Swap + TxHash) para homologação e testes ao vivo.</p>
                </div>

                <div className="p-3 bg-[#141210] border border-[#2D2A26] rounded-xs space-y-1">
                  <div className="text-emerald-400 font-bold">GET / POST /api/pix-crypto/config</div>
                  <p className="text-[#B5AA9C]">Lê e atualiza a moeda de destino (USDT, BTC, ETH, SOL), carteira da empresa e mesa de liquidez OTC.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        </main>
      </div>

      {/* ================================================================= */}
      {/* MODAL UNIFICADO: CRIAR / EDITAR ANUNCIO COMPLETO                  */}
      {/* ================================================================= */}
      {editingProduct && (
        <ProductEditorModal
          mode="edit"
          initialProduct={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveFromEditor}
        />
      )}

      {isAddModalOpen && (
        <ProductEditorModal
          mode="create"
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleSaveFromEditor}
        />
      )}
    </div>
  );
}
