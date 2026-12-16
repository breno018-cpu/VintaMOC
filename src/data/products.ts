import { Product } from '@/types';

export const INITIAL_PRODUCTS: Product[] = [
  // ==========================================
  // CAMISETAS HEAVYWEIGHT (260G/M²)
  // ==========================================
  {
    id: 'vm-001',
    slug: 'camiseta-oversized-acid-wash-vintage',
    name: 'Camiseta Heavyweight 260g Boxy Cut Acid Wash',
    category: 'camisetas',
    price: 119.90,
    originalPrice: 159.90,
    rating: 4.9,
    reviewsCount: 384,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Mocha Washed', hex: '#634636' },
      { name: 'Espresso Mineral', hex: '#1d1512' },
      { name: 'Bone White Cru', hex: '#f5f1e8' },
      { name: 'Areia Sand', hex: '#cfbea9' }
    ],
    description: 'A peça assinatura da VintaMOC. Desenvolvida em malha pesada 100% algodão penteado 260g/m² com lavagem industrial estonada em tons Café, Mocha e Bone White com toque aveludado. Gola canelada grossa de 3cm que não deforma após lavagens.',
    details: [
      'Gramatura pesada 260g/m² (estrutura encorpada)',
      'Gola 3cm em ribana canelada 2x1 anti-deformação',
      'Tingimento e lavagem reativa em tons pastéis e grafite',
      'Costura ombro a ombro reforçada com pesponto duplo'
    ],
    material: '100% Algodão Penteado Heavyweight 260g',
    inStock: true,
    stockQuantity: 48,
    isNew: false,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 2450
  },
  {
    id: 'vm-004',
    slug: 'camiseta-pastel-drop-tokyo',
    name: 'Camiseta Heavyweight Tokyo Pastel Washed',
    category: 'camisetas',
    price: 129.90,
    originalPrice: 169.90,
    rating: 4.9,
    reviewsCount: 238,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Azul Pastel Desbotado', hex: '#c5d5e4' },
      { name: 'Rosa Quartzo Pastel', hex: '#e8d8d8' },
      { name: 'Grafite Estonado', hex: '#2f3138' }
    ],
    description: 'Estampa silk-screen industrial na tonalidade grafite sobre base de tecido em cores pastéis lavadas a laser. O equilíbrio entre o peso das ruas e a suavidade das cores.',
    details: [
      'Silk screen com tinta à base d’água toque zero',
      'Gola 3cm espessa que não laceia',
      'Malha penteada 260g/m²',
      'Etiqueta interna estampada (sem coceira)'
    ],
    material: '100% Algodão Premium Penteado 260g',
    inStock: true,
    stockQuantity: 55,
    isNew: true,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 1980
  },
  {
    id: 'vm-009',
    slug: 'camiseta-boxy-montes-claros-stamp',
    name: 'Camiseta Boxy 260g "Est. 2023 Montes Claros" Stamp',
    category: 'camisetas',
    price: 124.90,
    originalPrice: 165.00,
    rating: 5.0,
    reviewsCount: 142,
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Creme Manteiga', hex: '#f0e8d5' },
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Verde Sage Pastel', hex: '#c5d8c5' }
    ],
    description: 'Homenagem às raízes industriais de Montes Claros (MOC). Malha penteada pesada 260g com carimbo técnico em tipografia noventista nas costas e estampa minimalista no peito.',
    details: [
      'Gramatura robusta 260g/m²',
      'Carimbo industrial noventista silk screen fosco',
      'Modelagem boxy americana com caimento reto',
      'Algodão sustentável certificado BCI'
    ],
    material: '100% Algodão Heavyweight 260g',
    inStock: true,
    stockQuantity: 38,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 890
  },
  {
    id: 'vm-010',
    slug: 'camiseta-heavyweight-mockneck-280g',
    name: 'Camiseta Heavyweight Mockneck Gola Alta 280g',
    category: 'camisetas',
    price: 139.90,
    originalPrice: 179.90,
    rating: 4.9,
    reviewsCount: 96,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Off-White Cru', hex: '#ebe7dd' },
      { name: 'Lavanda Faded', hex: '#d8cfd4' }
    ],
    description: 'Gola alta mockneck de 4cm em ribana pesada com elastano. Visual editorial e sofisticado, perfeita para sobreposições de inverno e alfaiataria urbana contemporânea.',
    details: [
      'Gramatura extra-pesada 280g/m²',
      'Gola mockneck 4cm anatômica que não aperta',
      'Costura dupla em toda a peça',
      'Lavagem reativa aveludada'
    ],
    material: '100% Algodão Penteado 280g',
    inStock: true,
    stockQuantity: 25,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 630
  },
  {
    id: 'vm-011',
    slug: 'camiseta-manga-longa-heavy-boxy',
    name: 'Camiseta Manga Longa Heavyweight Boxy 260g',
    category: 'camisetas',
    price: 149.90,
    originalPrice: 189.90,
    rating: 4.8,
    reviewsCount: 118,
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Carvão', hex: '#232529' },
      { name: 'Verde Sage Pastel', hex: '#c5d8c5' },
      { name: 'Azul Névoa Pastel', hex: '#c8d7e3' }
    ],
    description: 'Manga longa em algodão 260g com punhos canelados largos 2x1. Excelente caimento estruturado sem sobras de tecido e gola reforçada.',
    details: [
      'Malha grossa 260g/m² fio 20.1',
      'Punhos canelados reforçados de 6cm',
      'Ombros ligeiramente caídos (drop shoulder)',
      'Pré-lavada em lavanderia industrial'
    ],
    material: '100% Algodão Penteado Heavyweight 260g',
    inStock: true,
    stockQuantity: 34,
    isNew: false,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 770
  },

  // ==========================================
  // MOLETONS BOXY & HEAVY (400G/M²)
  // ==========================================
  {
    id: 'vm-002',
    slug: 'hoodie-streetwear-heavy-black',
    name: 'Moletom Boxy Cut 400g Felpado Industrial',
    category: 'moletons',
    price: 249.90,
    originalPrice: 320.00,
    rating: 5.0,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Mocha Espresso', hex: '#1d1512' },
      { name: 'Chocolate Washed', hex: '#4a3327' },
      { name: 'Bone White Cru', hex: '#f5f1e8' },
      { name: 'Caramelo Sand', hex: '#9e7456' }
    ],
    description: 'Moletom 3 cabos 400g/m² ultra pesado com felpa grossa interna. Corte boxy inspirado no streetwear noventista com caimento solto e capuz duplo estruturado sem cordão.',
    details: [
      'Moletom 3 cabos pesado 400g/m²',
      'Capuz duplo estruturado com caimento firme',
      'Punhos largos e barra canelada reforçada',
      'Encolhimento zero pré-lavado industrialmente'
    ],
    material: '80% Algodão 20% Poliéster Antipilling 400g',
    inStock: true,
    stockQuantity: 32,
    isNew: true,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 1680
  },
  {
    id: 'vm-012',
    slug: 'moletom-crewneck-gola-careca-400g',
    name: 'Moletom Crewneck Gola Careca 400g Heavyweight 90s',
    category: 'moletons',
    price: 229.90,
    originalPrice: 289.90,
    rating: 4.9,
    reviewsCount: 168,
    images: [
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Verde Sage Pastel', hex: '#c5d8c5' },
      { name: 'Creme Manteiga', hex: '#f0e8d5' },
      { name: 'Grafite Mineral', hex: '#2c2e35' }
    ],
    description: 'Versão gola careca clássica dos moletons universitários dos anos 90. Estrutura encorpada com felpa aveludada e detalhes de triângulo canelado no decote frontal.',
    details: [
      'Gramatura 400g/m² 3 cabos felpado',
      'Gola careca grossa com costura cruzada',
      'Modelagem boxy ampla',
      'Punhos canelados 2x1 com elastano'
    ],
    material: '80% Algodão 20% Poliéster 400g',
    inStock: true,
    stockQuantity: 28,
    isNew: false,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 1220
  },
  {
    id: 'vm-013',
    slug: 'moletom-half-zip-gola-alta-420g',
    name: 'Moletom Half-Zip Gola Alta com Zíper Metálico 420g',
    category: 'moletons',
    price: 269.90,
    originalPrice: 340.00,
    rating: 5.0,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M', 'G', 'GG'],
    colors: [
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Areia Suave', hex: '#eae3d2' },
      { name: 'Azul Névoa Pastel', hex: '#c8d7e3' }
    ],
    description: 'Moletom com meio zíper de metal YKK oxidado e gola alta imponente. O ápice do conforto térmico com o visual limpo do gorpcore urbano.',
    details: [
      'Moletom superpesado 420g/m²',
      'Zíper metálico YKK com puxador estilizado',
      'Bolsos laterais embutidos com forro de algodão',
      'Gola estruturada que fica armada'
    ],
    material: '85% Algodão 15% Poliéster 420g',
    inStock: true,
    stockQuantity: 20,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 510
  },

  // ==========================================
  // CALÇAS & BERMUDAS STREETWEAR
  // ==========================================
  {
    id: 'vm-003',
    slug: 'calca-cargo-street-utility',
    name: 'Calça Cargo Skate Relaxed Fit Sarja Pesada',
    category: 'calcas',
    price: 199.90,
    originalPrice: 249.90,
    rating: 4.8,
    reviewsCount: 164,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Sarja', hex: '#2e3036' },
      { name: 'Verde Eucalipto Pastel', hex: '#b8c9b8' },
      { name: 'Off-White Cru', hex: '#ebe7dd' }
    ],
    description: 'Sarja encorpada 100% algodão com 6 bolsos funcionais e modelagem reta inspirada na cultura skate e utilitária dos anos 90.',
    details: [
      'Sarja de algodão de alta gramatura',
      '6 bolsos funcionais com costuras travadas',
      'Cintura com elástico interno e cordão de ajuste',
      'Ajuste discreto na barra para usar afunilada ou ampla'
    ],
    material: '100% Sarja de Algodão Encorpada',
    inStock: true,
    stockQuantity: 28,
    isNew: false,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 1140
  },
  {
    id: 'vm-006',
    slug: 'calca-jeans-wide-leg-carpenter',
    name: 'Calça Jeans Vintage Carpenter 13oz Wide Leg',
    category: 'calcas',
    price: 219.90,
    originalPrice: 289.90,
    rating: 4.8,
    reviewsCount: 95,
    images: [
      'https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Azul Céu Faded', hex: '#7798ba' },
      { name: 'Grafite Stone Denim', hex: '#373a42' }
    ],
    description: 'Jeans robusto 13oz 100% algodão com modelagem skate carpenter, alça lateral para ferramentas e passadores largos de cinto.',
    details: [
      'Denim pesado 100% algodão 13oz',
      'Costura tripla nas junções principais',
      'Lavagem stone wash clara autêntica',
      'Caimento amplo wide leg'
    ],
    material: '100% Algodão Denim 13oz',
    inStock: true,
    stockQuantity: 22,
    isNew: false,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 710
  },
  {
    id: 'vm-014',
    slug: 'calca-moletom-heavyweight-380g-reta',
    name: 'Calça Moletom Heavyweight 380g Barra Reta Aberta',
    category: 'calcas',
    price: 189.90,
    originalPrice: 239.90,
    rating: 4.9,
    reviewsCount: 112,
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Areia Suave', hex: '#eae3d2' },
      { name: 'Verde Sage Pastel', hex: '#c5d8c5' }
    ],
    description: 'A calça de moletom que substitui a calça de alfaiataria. Barra reta sem elástico (open bottom), corte reto fluido e bolsos faca profundos.',
    details: [
      'Moletom 3 cabos macio 380g/m²',
      'Barra reta ampla sem elástico',
      'Cintura com elástico embutido e cordão de algodão cru',
      'Bolso traseiro chapado com etiqueta tecida'
    ],
    material: '80% Algodão 20% Poliéster 380g',
    inStock: true,
    stockQuantity: 36,
    isNew: true,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 940
  },
  {
    id: 'vm-015',
    slug: 'bermuda-cargo-skate-sarja-10oz',
    name: 'Bermuda Cargo Skate Relaxed Fit Sarja 10oz',
    category: 'calcas',
    price: 159.90,
    originalPrice: 199.90,
    rating: 4.7,
    reviewsCount: 84,
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Sarja', hex: '#2e3036' },
      { name: 'Verde Eucalipto Pastel', hex: '#b8c9b8' },
      { name: 'Creme Manteiga', hex: '#f0e8d5' }
    ],
    description: 'Bermuda utilitária na altura do joelho inspirada nos anos 90. Bolsos fole espaçosos com lapela e sarja amaciada com elastano para liberdade de movimento.',
    details: [
      'Sarja amaciada 10oz com 2% elastano',
      '6 bolsos resistentes',
      'Comprimento clássico no joelho',
      'Costuras reforçadas no gancho'
    ],
    material: '98% Algodão 2% Elastano Sarja 10oz',
    inStock: true,
    stockQuantity: 42,
    isNew: false,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 680
  },

  // ==========================================
  // JAQUETAS & OUTERWEAR
  // ==========================================
  {
    id: 'vm-005',
    slug: 'jaqueta-varsity-retro-bomber',
    name: 'Jaqueta Retro Racing Bomber Matelassê',
    category: 'jaquetas',
    price: 349.90,
    originalPrice: 429.90,
    rating: 4.9,
    reviewsCount: 112,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M', 'G', 'GG'],
    colors: [
      { name: 'Grafite & Manteiga', hex: '#232529' },
      { name: 'Sage & Off-White', hex: '#485548' }
    ],
    description: 'Jaqueta bomber inspirada nas jaquetas colegiais e automobilísticas dos anos 90, com forro acolchoado matelassê e botões metálicos de pressão.',
    details: [
      'Forro térmico acolchoado em matelassê',
      'Bordado em ponto cheio nas costas VintaMOC',
      'Bolso interno para smartphone',
      'Ribana listrada nos punhos e barra'
    ],
    material: 'Sarja Pesada com Forro Acolchoado',
    inStock: true,
    stockQuantity: 18,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 540
  },
  {
    id: 'vm-016',
    slug: 'jaqueta-coach-jacket-impermeavel',
    name: 'Jaqueta Coach Jacket Impermeável Forrada VintaMOC',
    category: 'jaquetas',
    price: 299.90,
    originalPrice: 380.00,
    rating: 4.9,
    reviewsCount: 76,
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: [
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Verde Sage', hex: '#7a8e7a' },
      { name: 'Azul Névoa', hex: '#8ea3b5' }
    ],
    description: 'Clássica coach jacket dos anos 90 em nylon resinado repelente à água com forro em tricoline de algodão macio e cordão de ajuste na barra.',
    details: [
      'Nylon taslan impermeável e corta-vento',
      'Forro interno 100% algodão para respirabilidade',
      'Botões de pressão metálicos pretos foscos',
      'Logo sutil bordado no peito em grafite tonal'
    ],
    material: 'Nylon Taslan com Forro 100% Algodão',
    inStock: true,
    stockQuantity: 24,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 430
  },
  {
    id: 'vm-017',
    slug: 'jaqueta-jeans-trucker-oversized-14oz',
    name: 'Jaqueta Jeans Trucker Oversized 14oz Denim Estonado',
    category: 'jaquetas',
    price: 329.90,
    originalPrice: 410.00,
    rating: 5.0,
    reviewsCount: 65,
    images: [
      'https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M', 'G', 'GG'],
    colors: [
      { name: 'Azul Vintage Faded', hex: '#6384a6' },
      { name: 'Grafite Stone Denim', hex: '#373a42' }
    ],
    description: 'Jaqueta trucker em denim 14oz pesado com corte quadrado amplo. Pespontos duplos em linha ocre, bolsos frontais com aba e botões com acabamento bronze envelhecido.',
    details: [
      'Denim pesado 14oz 100% algodão',
      'Lavagem stone wash vintage com desgastes pontuais',
      'Ajustadores na cintura com botões metálicos',
      'Caimento estruturado com espaço para hoodies por baixo'
    ],
    material: '100% Algodão Denim Pesado 14oz',
    inStock: true,
    stockQuantity: 19,
    isNew: false,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 390
  },

  // ==========================================
  // ACESSÓRIOS & UTILITÁRIOS
  // ==========================================
  {
    id: 'vm-007',
    slug: 'bone-dad-hat-vintage-washed',
    name: 'Boné Dad Hat Industrial Washed 6 Painéis',
    category: 'acessorios',
    price: 89.90,
    originalPrice: 119.90,
    rating: 5.0,
    reviewsCount: 340,
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M'],
    colors: [
      { name: 'Grafite Faded', hex: '#2b2d33' },
      { name: 'Verde Sage Pastel', hex: '#b5c6b5' },
      { name: 'Bege Manteiga', hex: '#ded6c1' }
    ],
    description: 'Boné estilo desconstruído em sarja amaciada com lavagem stone wash e regulador traseiro em fivela de metal oxidado.',
    details: [
      'Copa desconstruída clássica anos 90',
      'Bordado frontal sutil com selo VintaMOC',
      'Fivela traseira em metal envelhecido',
      'Aba curva com 6 costuras'
    ],
    material: '100% Sarja de Algodão Stone Washed',
    inStock: true,
    stockQuantity: 65,
    isNew: false,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 3120
  },
  {
    id: 'vm-008',
    slug: 'shoulder-bag-cordura-tactical',
    name: 'Shoulder Bag Ripstop Utility VintaMOC',
    category: 'acessorios',
    price: 99.90,
    originalPrice: 139.90,
    rating: 4.8,
    reviewsCount: 182,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M'],
    colors: [
      { name: 'Grafite Asfalto', hex: '#222326' },
      { name: 'Areia Pastel', hex: '#c9beaa' }
    ],
    description: 'Bolsa tiracolo impermeável em tecido Ripstop militar com zíperes reforçados e mosquetão em polímero de alta resistência.',
    details: [
      'Tecido Ripstop à prova de respingos',
      'Divisória interna acolchoada para celular',
      'Alça removível e regulável de 1,40m',
      'Puxadores ergonômicos'
    ],
    material: 'Nylon Ripstop Impermeável',
    inStock: true,
    stockQuantity: 40,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 960
  },
  {
    id: 'vm-018',
    slug: 'pack-meias-cano-alto-streetwear-3-pares',
    name: 'Pack Meias Cano Alto Streetwear Algodão Canelado (3 Pares)',
    category: 'acessorios',
    price: 69.90,
    originalPrice: 89.90,
    rating: 4.9,
    reviewsCount: 220,
    images: [
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M'],
    colors: [
      { name: 'Mix 3 Cores (Off-White, Grafite, Sage)', hex: '#ebe7dd' },
      { name: 'All Black Grafite', hex: '#232529' }
    ],
    description: 'Pack com 3 pares de meias atoalhadas de cano alto em algodão macio canelado 2x1 com calcanhar reforçado e logo bordado no cano.',
    details: [
      'Algodão atoalhado anatômico anti-odor',
      'Cano alto de 20cm com elasticidade firme',
      'Bordado industrial VintaMOC',
      'Costura frontal invisível sem atrito nos dedos'
    ],
    material: '80% Algodão 17% Poliamida 3% Elastano',
    inStock: true,
    stockQuantity: 80,
    isNew: true,
    isBestSeller: true,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 1540
  },
  {
    id: 'vm-019',
    slug: 'cinto-tatico-militar-quick-release',
    name: 'Cinto Tático Militar com Fivela Roll Quick-Release',
    category: 'acessorios',
    price: 59.90,
    originalPrice: 79.90,
    rating: 4.8,
    reviewsCount: 145,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M'],
    colors: [
      { name: 'Grafite Mineral', hex: '#2c2e35' },
      { name: 'Verde Militar Faded', hex: '#586b58' },
      { name: 'Areia Pastel', hex: '#c9beaa' }
    ],
    description: 'Cinto em fita de poliamida militar de 38mm de alta resistência à tração com fivela cobra roll de liberação rápida em liga metálica.',
    details: [
      'Fita de 38mm em nylon militar de alta tenacidade',
      'Fivela em liga de zinco com acionamento em 1 clique',
      'Ajuste contínuo milimétrico sem furos',
      'Comprimento de 1,25m adaptável'
    ],
    material: 'Fita de Nylon Militar com Fivela em Liga Metálica',
    inStock: true,
    stockQuantity: 50,
    isNew: false,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 890
  },
  {
    id: 'vm-020',
    slug: 'lanyard-chaveiro-industrial-vintamoc',
    name: 'Cordão Lanyard Industrial & Porta-Cartões VintaMOC',
    category: 'acessorios',
    price: 49.90,
    originalPrice: 69.90,
    rating: 5.0,
    reviewsCount: 98,
    images: [
      'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    sizes: ['M'],
    colors: [
      { name: 'Grafite & Amarelo ML', hex: '#232529' },
      { name: 'Sage & Off-White', hex: '#7a8e7a' }
    ],
    description: 'Chaveiro de pescoço estilo lanyard com mosquetão em alumínio e porta-cartões compacto em sarja encorpada com selo industrial.',
    details: [
      'Mosquetão giratório 360° em alumínio anodizado',
      'Fita acetinada com estampa tipográfica em alta definição',
      'Trava de segurança na nuca contra estrangulamento',
      'Acompanha porta-cartões com 2 divisórias'
    ],
    material: 'Poliamida Acetinada com Mosquetão em Alumínio',
    inStock: true,
    stockQuantity: 70,
    isNew: true,
    isBestSeller: false,
    mercadoLivreUrl: 'https://lista.mercadolivre.com.br/vintamoc',
    mercadoLivreSales: 720
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Lucas Almeida',
    location: 'São Paulo, SP',
    verified: true,
    rating: 5,
    date: 'Há 2 dias',
    product: 'Camiseta Heavyweight 260g Boxy Cut Acid Wash',
    comment: 'Comprei a na cor Verde Sage Pastel e o tom é surreal de lindo! Tecido pesado de verdade que cai reto no corpo, a gola grossa não deforma. Comprei no Mercado Livre deles ano passado e agora peguei no site oficial com desconto no Pix.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'rev-2',
    name: 'Matheus Rocha',
    location: 'Belo Horizonte, MG',
    verified: true,
    rating: 5,
    date: 'Há 4 dias',
    product: 'Moletom Boxy Cut 400g Felpado Industrial',
    comment: 'Corte boxy 90s impecável! O tom Grafite Carvão tem uma nuance industrial muito louca. O moletom é pesado, grosso e quentinho. Chegou em 24h pelo Mercado Envios FULL.',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'rev-3',
    name: 'Camila Guimarães',
    location: 'Curitiba, PR',
    verified: true,
    rating: 5,
    date: 'Há 1 semana',
    product: 'Calça Cargo Skate Relaxed Fit Sarja Pesada',
    comment: 'A sarja na cor Verde Eucalipto Pastel é perfeita. Veste super bem no tênis, costuras reforçadas e cheia de bolsos úteis. Parabéns pelo trampo, VintaMOC!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'rev-4',
    name: 'Rodrigo Fontes',
    location: 'Rio de Janeiro, RJ',
    verified: true,
    rating: 5,
    date: 'Há 1 semana',
    product: 'Camiseta Heavyweight Mockneck Gola Alta 280g',
    comment: 'Essa mockneck é absurda! Tecido de 280g que não marca o corpo, veste impecável com calça cargo. Entrega do Mercado Envios FULL foi surreal, comprei ontem às 15h e recebi hoje às 11h.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'rev-5',
    name: 'Felipe Santana',
    location: 'Campinas, SP',
    verified: true,
    rating: 5,
    date: 'Há 2 semanas',
    product: 'Calça Moletom Heavyweight 380g Barra Reta Aberta',
    comment: 'Melhor calça de moletom que já comprei no Brasil. A barra reta aberta fica perfeita por cima de qualquer tênis chunky/skate. Caimento reto que não afunila na perna.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  }
];
