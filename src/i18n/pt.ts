// src/i18n/pt.js

export const pt = {
  // =================================================
  // BARRA DE NAVEGAÇÃO
  // =================================================
  nav: {
    home: 'Início',
    products: 'Produtos',
    catalog: 'Catálogo',
<<<<<<< HEAD
    about: 'Sobre nós',
    company: 'A Empresa',
    social: 'Impacto Social',
    distributor: 'Distribuidor',
    contact: 'Contato'
=======
    promos: 'Promoções',
    about: 'Sobre Nós',
    company: 'A Empresa',
    social: 'Impacto Social',
    distributor: 'Distribuidor',
    contact: 'Contato',
    login: 'Iniciar Sessão'
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
  },

  // =================================================
  // HERO / CAPA GERAL
  // =================================================
  hero: {
    title: "Bem-vindos",
    subtitle: "Qualidade que perdura"
  },

  // =================================================
  // TEXTOS COMUNS
  // =================================================
  common: {
    seeMore: "Ver mais",
    division: "Divisão",
    buy: "Comprar",
    redirecting: "Redirecionando...",
    download: "Baixar",
    language: "Idioma",
<<<<<<< HEAD
    scrollDown: "Role para baixo",
=======
    scrollDown: "Deslize para baixo",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    previous: "Anterior",
    next: "Próximo"
  },

  // =================================================
  // CHATBOT (BotGo)
  // =================================================
  chatbot: {
<<<<<<< HEAD
    // ── Mensagens gerais ──
    greeting:            'Olá! Sou o BotGo 🤖. Como posso te ajudar hoje?',
    placeholder:         'Digite uma mensagem...',
    listeningState:      'Ouvindo...',
    thinking:            'Pensando...',
    errorMsg:            'Erro de conexão.',
    voiceAssistantTitle: 'Assistente Virtual',
    voiceCode:           'pt-BR',

    // ── Botões de ação ──
    salesBtn:   'Solicitar cotação pelo WhatsApp',
    pdfBtn:     'Ver catálogo PDF',
    waStart:    'Olá Grupo Ortiz, gostaria de uma cotação',

    // ── Tooltip desktop (cartão) ──
    tooltipTitle:  'Como posso',
    tooltipAccent: 'te ajudar hoje?',
    tooltipCta:    '¡Iniciar chat agora!',
    tooltipItems: [
      { text: 'Solicite',                  bold: 'informações sobre produtos'     },
      { text: 'Faça seu',                  bold: 'pedido diretamente'             },
      { text: 'Contate',                   bold: 'o atendimento ao cliente'       },
      { text: 'Baixe',                     bold: 'catálogos e fichas técnicas'    },
    ],

    // ── Pílula mobile ──
    pillLabelSmall: 'Como posso',
    pillLabelBig:   'TE AJUDAR HOJE?',
  },

  pwa: {
    appName: "Grupo Ortiz",
    title: "Instalar GO App",
    description: "Acesso rápido a partir da sua tela inicial",
    install: "Instalar",
    notNow: "Agora não",
    timeLabel: "agora"
=======
    greeting: 'Olá! Sou o BotGo 🤖. Como posso ajudá-lo hoje?',
    placeholder: 'Escreva uma mensagem...',
    listeningState: 'Ouvindo...',
    thinking: 'Pensando...',
    errorMsg: 'Erro de conexão.',
    salesBtn: 'Cotação pelo WhatsApp',
    voiceAssistantTitle: 'Assistente Virtual',
    voiceCode: 'pt-BR',
    waStart: 'Olá Grupo Ortiz, gostaria de uma cotação',
    pdfBtn: 'Ver catálogo PDF',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
  },

  // =================================================
  // PÁGINA DE PROMOÇÕES
  // =================================================
  promociones: {
    meta_title: "Promoções | Grupo Ortiz",
    hero: {
      label: "OFERTAS ESPECIAIS",
      title: "PROMOÇÕES",
      subtitle: "Aproveite nossas ofertas por tempo limitado",
      validity: "Válido até esgotar o estoque*"
    },
    discount_badge: "ATÉ",
    off_text: "DE DESCONTO",
<<<<<<< HEAD
    original_price: "Antes",
=======
    original_price: "De",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    promo_price: "Preço Especial",
    buy_button: "Solicitar Cotação",
    contact_cta: "Entre em contato com um consultor para mais informações",
    valid_until: "Válido até esgotar o estoque*",

    products: [
      {
        id: "promo-stretch",
        name: "Stretch Film",
        subtitle: "$33 POR KG EM STRETCH COLORIDO",
        image: "/images/stretch/manual.webp",
        discount: 35,
        originalPrice: "",
        promoPrice: "$33/KG",
        features: [
          "Filme extensível colorido",
          "Preço especial por quilograma",
          "Estoque limitado",
          "Disponível em várias cores"
        ],
        validUntil: "Válido até esgotar o estoque*"
      },
      {
        id: "promo-cuerda",
        name: "Corda",
        subtitle: "$33 POR KG",
        image: "/images/cuerdas/CuerdaT1.webp",
        discount: 25,
        originalPrice: "",
        promoPrice: "$33/KG",
        features: [
          "Corda de alta qualidade",
          "Preço especial por quilograma",
          "Oferta por tempo limitado",
          "Disponibilidade sujeita ao estoque"
        ],
        validUntil: "Válido até esgotar o estoque*"
      }
    ]
  },

  // =================================================
  // PÁGINA DE CATÁLOGO
  // =================================================
  catalog: {
    hero: {
      label: "DOCUMENTAÇÃO",
      title: "CATÁLOGO GERAL",
      description: "Qualidade e soluções integradas em um único documento. Selecione seu idioma preferido para obter nossa apresentação corporativa.",
      scrollText: "VER DIVISÕES"
    },
    carousel: {
      label: "DOWNLOADS DISPONÍVEIS",
      title: "CATÁLOGO POR DIVISÃO",
    },
    languageLabel: "Language / Idioma",
    downloadButton: "BAIXAR PDF",
    divisions: [
      {
        id: "1",
<<<<<<< HEAD
        name: "STRETCH FILM",
        desc: "Filme stretch para fixar e proteger cargas. Solução eficiente para paletização e transporte seguro.",
=======
        name: "FILME EXTENSÍVEL",
        desc: "Filme stretch para proteger e fixar cargas. Solução eficiente para paletização e transporte seguro.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        image: "/images/catalogo/img1.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/1HYGcpgkRO_7OX22IcWvRpzpLZKgpYV3A/view?usp=sharing",
          en: "https://drive.google.com/file/d/1QZ6jmKyc-CGLwh9brbeZSQ5OOzkKdBCQ/view?usp=sharing",
        }
      },
      {
        id: "2",
        name: "CORDA",
        desc: "Resistência e durabilidade para amarração industrial e pesqueira. Fabricadas com materiais de alta qualidade para uso intensivo.",
        image: "/images/catalogo/img2.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/14GrV9P1ViQKvFp3BucYjgmryRgWKLEZh/view?usp=sharing",
          en: "https://drive.google.com/file/d/19Tvd_VHjogSE7y7cLZYr4ra__4vB4nOm/view?usp=sharing",
        }
      },
      {
        id: "3",
<<<<<<< HEAD
        name: "RAFIA",
        desc: "O padrão em fixação para agricultura e indústria. Material resistente e flexível para múltiplas aplicações.",
=======
        name: "RÁFIA",
        desc: "O padrão em amarração para agricultura e indústria. Material resistente e flexível para múltiplas aplicações.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        image: "/images/catalogo/img3.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/1uAiR4uxO2iX_LsNFul6kXeb7jnnCEV_J/view?usp=sharing",
          en: "https://drive.google.com/file/d/10PV-sxexE8UkFSOhdTJBe1xWCy_tdFib/view?usp=sharing",
        }
      },
      {
        id: "4",
<<<<<<< HEAD
        name: "SACO DE REDE",
=======
        name: "SACO DE MALHA",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        desc: "Tecido de malha aberta para máxima ventilação agrícola. Soluções versáteis para embalagem e transporte de produtos do campo.",
        image: "/images/catalogo/img4.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/1OQKGpnRCfA2yFdAlT6q7GczYua2FFFVU/view?usp=sharing",
          en: "https://drive.google.com/file/d/1wldGL6XuqH-Ruth9Y01-hkNnPlbg9SW5/view?usp=sharing",
        }
      },
      {
        id: "5",
        name: "SACO",
<<<<<<< HEAD
        desc: "Polipropileno tecido plano para embalagem em massa. Resistência superior para produtos a granel.",
=======
        desc: "Polipropileno tecido plano para embalagem a granel. Resistência superior para produtos em grande volume.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        image: "/images/catalogo/img5.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/16S43-PUrQECO9q2J1fOgbN-YeIxQ2GhP/view?usp=sharing",
          en: "https://drive.google.com/file/d/1fkZvAWTT3mnBkxQ0Gbb2kRgOoN2dJZiK/view?usp=sharing",
        }
      },
      {
        id: "6",
        name: "CANTONEIRA",
        desc: "Proteção estrutural e estabilidade para paletes. Reforço essencial em logística e armazenamento de carga.",
        image: "/images/catalogo/img6.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/181Hvr0HQffLU3rmcXkccYoqj-Y_A-gxr/view?usp=sharing",
          en: "https://drive.google.com/file/d/1DdcEavACvuY00oyMyC9rOWRybi9jnQrD/view?usp=sharing",
        }
      },
      {
        id: "7",
<<<<<<< HEAD
        name: "FLEXÍVEL",
=======
        name: "EMBALAGEM FLEXÍVEL",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        desc: "Filmes de alta barreira e laminação especializada. Proteção ideal para alimentos e produtos industriais.",
        image: "/images/catalogo/img7.webp",
        catalogs: {
          es: "https://drive.google.com/file/d/1TGxUcGHjW1NHF8K8YkRisbRE8uAuTnPO/view?usp=sharing",
          en: "https://drive.google.com/file/d/126eYsoqq9WI1SR-zoMdQJE7HS8cJR48m/view?usp=sharing",
        }
      }
    ]
  },

  // =================================================
  // LISTA PRINCIPAL (Carrossel /products)
  // =================================================
  products_list: [
    {
      img: "carrusel/img1.webp",
      division: "STRETCH FILM",
<<<<<<< HEAD
      descripcion: "Filme extensível de alta clareza óptica e padrões de qualidade. Garante a integridade da carga e eficiência em custos. Nossa linha inclui opção Biodegradável, formulada para se degradar 90% mais rápido.",
=======
      descripcion: "Filme extensível de alta claridade óptica e padrões de qualidade. Garante a integridade da carga e eficiência em custos. Nossa linha inclui opção Biodegradável, formulada para degradar-se 90% mais rápido.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      slug: "stretch-film",
      video: "carrusel/stretch-film.mp4"
    },
    {
<<<<<<< HEAD
      img: "carrusel/img4.webp",
      division: "SACO DE REDE",
      descripcion: "Sacos de malha de Rafia de Polipropileno em tecido circular de alta resistência e durabilidade. Design ventilado ideal para frutas e verduras.",
      slug: "arpillas",
      video: "carrusel/arpillas.mp4"
    },
    {
      img: "carrusel/img2.webp",
      division: "CORDA",
      descripcion: "Corda de Filamento de Polipropileno (PP) de alto desempenho. Equilíbrio perfeito: extrema leveza sem sacrificar resistência à ruptura.",
=======
      img: "carrusel/img2.webp",
      division: "CORDA",
      descripcion: "Corda de Filamento de Polipropileno (PP) de alto desempenho. Equilíbrio perfeito: extrema leveza sem sacrificar a resistência à ruptura.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      slug: "cuerdas",
      video: "carrusel/cuerdas.mp4"
    },
    {
      img: "carrusel/img3.webp",
<<<<<<< HEAD
      division: "RAFIA",
      descripcion: "Rafia de Filme de Polipropileno (PP) de alto desempenho. Grande leveza e alta resistência à ruptura. Flexível e versátil.",
=======
      division: "RÁFIA",
      descripcion: "Ráfia de Filme de Polipropileno (PP) de alto desempenho. Grande leveza e alta resistência à ruptura. Flexível e versátil.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      slug: "rafias",
      video: "carrusel/rafia.mp4"
    },
    {
<<<<<<< HEAD
      img: "carrusel/img5.webp",
      division: "SACO",
      descripcion: "Sacos de Rafia de qualidade superior. Solução de embalagem robusta para alimentos, produtos químicos e fertilizantes.",
=======
      img: "carrusel/img4.webp",
      division: "SACO DE MALHA",
      descripcion: "Sacos de malha de Ráfia de Polipropileno em tecido plano com costura reforçada tipo 'L'. Design ventilado ideal para frutas e verduras.",
      slug: "arpillas",
      video: "carrusel/arpillas.mp4"
    },
    {
      img: "carrusel/img5.webp",
      division: "SACO",
      descripcion: "Sacos de Ráfia de qualidade superior. Solução de embalagem robusta para alimentos, produtos químicos e fertilizantes.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      slug: "sacos",
      video: "carrusel/sacos.mp4"
    },
    {
      img: "carrusel/img6.webp",
      division: "CANTONEIRA",
      descripcion: "Cantoneiras de papelão para otimizar a logística. Resistência estrutural e maior estabilidade de carga.",
      slug: "esquineros",
      video: "carrusel/esquineros.mp4"
    },
    {
      img: "carrusel/img7.webp",
<<<<<<< HEAD
      division: "FLEXÍVEL",
=======
      division: "EMBALAGEM FLEXÍVEL",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      descripcion: "A Neo Empaques International é especializada em soluções avançadas de embalagem flexível, projetadas para otimizar a conservação e apresentação de produtos em múltiplas indústrias.",
      slug: "empaques-flexibles",
      video: "carrusel/bobina-impresa.mp4"
    }
  ],

  // =================================================
  // PÁGINA: STRETCH FILM (Filme Extensível)
  // =================================================
  stretch_film: {
    meta_title: "Filme Extensível | Grupo Ortiz",
<<<<<<< HEAD
    back_aria: "Voltar para produtos",
=======
    back_aria: "Voltar aos produtos",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      width: "Largura",
      length: "Comprimento",
<<<<<<< HEAD
      gauge: "Gauge",
      weight: "Peso",
      type: "Uso"
    },

   products: [
      {
        name: 'STRETCH PREMIUM',
        img: '/images/stretch/premium.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Desenvolvido para maquinário de alta exigência, este filme stretch de estiramento moderado oferece uma solução eficiente e confiável para fixar cargas em processos automatizados. Sua composição garante alta resistência e desempenho superior em aplicações de embalagem exigentes.",
        specs_values: { width: "19-30 pol", length: "1000-15000 ft", gauge: "40-110", weight: "10-40 kg", type: "Manual" },
        gallery: [
          '/images/stretch/premium2.png',
          '/images/stretch/premium.png',
          '/images/stretch/premium3.png'
=======
      gauge: "Espessura/Mícrons",
      weight: "Peso do Rolo",
      type: "Uso"
    },

    products: [
      {
        name: 'STRETCH PREMIUM',
        img: '/images/stretch/stretch.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Projetado para a paletização manual, este filme stretch de estiramento moderado oferece uma solução prática e eficiente para fixar cargas sem necessidade de maquinário automático. Sua composição garante boa resistência e desempenho confiável em processos de embalagem.",
        specs_values: { width: "19-30 cm", length: "1000-15000", gauge: "40-110", weight: "10-40 kg", type: "Manual" },
        gallery: [
          '/images/stretch/stretch2.png',
          '/images/stretch/stretch.png',
          '/images/stretch/stretch3.png'
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        ]
      },
      {
        name: 'AUTOMÁTICO',
        img: '/images/stretch/stretch.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
<<<<<<< HEAD
        description: "Desenvolvido para ser aplicado com máquinas envolvedoras tradicionais, este filme stretch oferece alto rendimento e excelente desempenho em processos automatizados de paletização. Sua formulação garante resistência e estabilidade na fixação de cargas.",
        specs_values: { width: "18-30 pol", length: "2000-15000 ft", gauge: "50-110", weight: "10-49 kg", type: "Automático" },
=======
        description: "Projetado para ser aplicado com máquinas envolvedoras de baixa e média velocidade, este filme stretch oferece alto desempenho e excelente rendimento em processos automatizados de paletização. Sua formulação garante resistência e estabilidade na fixação de cargas.",
        specs_values: { width: "18-30 cm", length: "2000-15000", gauge: "50-110", weight: "10-49 kg", type: "Automático" },
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        gallery: [
          '/images/stretch/stretch2.png',
          '/images/stretch/stretch.png',
          '/images/stretch/stretch3.png'
        ]
      },
      {
        name: 'MANUAL PRÉ-ESTIRADO',
<<<<<<< HEAD
        img: '/images/stretch/prestirado.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Desenvolvido para aplicação manual de alto desempenho, este filme pré-estirado destaca-se por oferecer uma das menores espessuras do mercado. Sua tecnologia elimina a necessidade de exercer força adicional ao envolver, facilitando seu uso imediato e melhorando a eficiência no processo de paletização.",
        specs_values: { width: "16-17 pol", length: "7000-25000 ft", gauge: "40-120", weight: "10-40 kg", type: "Manual" },
        gallery: [
          '/images/stretch/prestirado2.png',
          '/images/stretch/prestirado.png',
          '/images/stretch/prestirado3.png'
        ]
      },
      {
        name: 'BANDING MANUAL',
        img: '/images/stretch/banding.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Desenvolvido para aplicação em envoltório manual com estiramento moderado, este filme stretch tradicional oferece excelente desempenho em processos de embalagem e fixação de carga. Sua composição garante resistência e estabilidade em aplicações gerais.",
        specs_values: { width: "3-12 pol", length: "7000-25000 ft", gauge: "40-120", weight: "10-40 kg", type: "Manual" },
        gallery: [
          '/images/stretch/banding3.png',
          '/images/stretch/banding.png',
          '/images/stretch/banding2.png'
        ]
      },
      {
        name: 'CORELESS',
        img: '/images/stretch/coreles.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Filme stretch sem tubete de papelão, desenvolvido para maximizar o aproveitamento do material e reduzir resíduos no processo de paletização. Sua construção multicamadas oferece alta resistência ao rasgo, excelente alongamento e uma fixação firme da carga, ideal para aplicações manuais e semiautomáticas.",
        specs_values: {
          width: "18-20 pol",
          length: "1000-2000 ft",
          gauge: "60-80",
          weight: "3-10 kg",
          type: "Manual / Semiautomático"
        },
        gallery: [
          '/images/stretch/coreles2.png',
          '/images/stretch/coreles.png',
          '/images/stretch/coreles3.png'
        ]
      },
      {
        name: 'MANUAL RÍGIDO',
        img: '/images/stretch/stretch.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Formulado especialmente para aplicações em envoltório manual com estiramento limitado, este filme stretch oferece alto desempenho e grande confiabilidade em processos de embalagem. Sua composição garante estabilidade e eficiência na fixação de cargas.",
        specs_values: { width: "17-30 pol", length: "1000-15000 ft", gauge: "40-90", weight: "10-40 kg", type: "Manual", color: "Preto/Colorido" },
=======
        img: '/images/stretch/stretch.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Projetado para aplicação manual de alto desempenho, este filme pré-estirado destaca-se por oferecer uma das menores espessuras do mercado. Sua tecnologia elimina a necessidade de exercer força adicional ao envolver, facilitando seu uso imediato e melhorando a eficiência no processo de paletização.",
        specs_values: { width: "16-17 cm", length: "7000-25000", gauge: "40-120", weight: "10-40 kg", type: "Manual" },
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        gallery: [
          '/images/stretch/stretch2.png',
          '/images/stretch/stretch.png',
          '/images/stretch/stretch3.png'
        ]
<<<<<<< HEAD
=======
      },
      {
        name: 'MANUAL BANDING',
        img: '/images/stretch/manual.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Projetado para sua aplicação em envoltório manual com estiramento moderado, este filme stretch tradicional oferece excelente desempenho em processos de embalagem e fixação de carga. Sua composição garante resistência e estabilidade em aplicações gerais.",
        specs_values: { width: "3-12 cm", length: "7000-25000", gauge: "40-120", weight: "10-40 kg", type: "Manual" },
        gallery: [
          '/images/stretch/stretch2.png',
          '/images/stretch/manual.png',
          '/images/stretch/rigido3.png'
        ]
      },
      {
        name: 'MANUAL RÍGIDO',
        img: '/images/stretch/rigido.png',
        video: "/videos/stretch/fondo.mp4",
        link: '#',
        description: "Formulado especialmente para aplicações em envoltório manual com estiramento limitado, este filme stretch oferece alto desempenho e grande confiabilidade em processos de embalagem. Sua composição garante estabilidade e eficiência na fixação de cargas.",
        specs_values: { width: "17-30 cm", length: "1000-15000", gauge: "40-90", weight: "10-40 kg", type: "Manual", color: "Preto/Colorido" },
        gallery: [
          '/images/stretch/rigido2.png',
          '/images/stretch/rigido.png',
          '/images/stretch/rigido3.png'
        ]
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      }
    ]
  },

  // =================================================
  // PÁGINA: CORDAS
  // =================================================
  cuerdas: {
    meta_title: "Cordas | Grupo Ortiz",
    back_aria: "Voltar",
    loading: "Carregando...",
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      load: "Rendimento",
      mat: "Material",
      weight: "Peso",
      resist: "Resistência",
      charge: "Apresentação"
    },

    products: [
      {
<<<<<<< HEAD
        name: 'CORDA FERAGEM',
        img: '/images/cuerdas/CuerdaT1.webp',
        video: "/videos/cuerdas/cuerda-1.mp4",
        link: '#',
        description: "Desenvolvido com polipropileno e um avançado filtro UV, este cabo é ideal para atividades com alta exposição solar. Sua formulação especializada retarda o desgaste natural e prolonga sua vida útil, garantindo maior resistência e durabilidade frente às intempéries. É a corda perfeita para feragens, proporcionando firmeza, segurança e desempenho confiável em aplicações gerais e trabalhos exigentes.",
=======
        name: 'CORDA FERRETEIRA',
        img: '/images/cuerdas/CuerdaT1.webp',
        video: "/videos/cuerdas/cuerda-1.mp4",
        link: '#',
        description: "Fabricada com polipropileno e um avançado filtro UV, esta corda é ideal para atividades com alta exposição solar. Sua formulação especializada retarda o desgaste natural e prolonga sua vida útil, garantindo maior resistência e durabilidade frente às intempéries. É a corda perfeita para proporcionar firmeza, segurança e desempenho confiável em aplicações gerais e trabalhos exigentes.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: { load: "1.980 m", mat: "PP-UV", weight: "18 kg", resist: "175 kg", charge: "4-19 mm" },
        gallery: [
          '/images/cuerdas/CuerdaT1-2.png',
          '/images/cuerdas/CuerdaT1.webp',
          '/images/cuerdas/CuerdaT1-1.png'
        ]
      },
      {
<<<<<<< HEAD
        name: 'CORDA ESTUFA',
        img: '/images/cuerdas/CuerdaNegra.webp',
        video: "/videos/cuerdas/CuerdaI.mp4",
        link: '#',
        description: "Desenvolvido com polipropileno (PP) e estabilizador UV, este cabo é ideal para o setor marítimo e atividades com alta exposição solar. Sua formulação especializada retarda o desgaste provocado pela radiação ultravioleta, prolongando sua vida útil e garantindo maior resistência às intempéries. É a solução perfeita para proporcionar firmeza e estabilidade em macrotúneis agrícolas.",
=======
        name: 'CORDA PARA ESTUFA',
        img: '/images/cuerdas/CuerdaNegra.webp',
        video: "/videos/cuerdas/CuerdaI.mp4",
        link: '#',
        description: "Fabricada com polipropileno (PP) e estabilizador UV, esta corda é ideal para o setor marítimo e atividades com alta exposição solar. Sua formulação especializada retarda o desgaste provocado pela radiação ultravioleta, prolongando sua vida útil e garantindo maior resistência às intempéries. É a solução perfeita para proporcionar firmeza e estabilidade em macro-túneis agrícolas.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: { load: "3.240 m", mat: "PP-UV", weight: "18 kg", resist: "105 kg", charge: "3-8 mm" },
        gallery: [
          '/images/cuerdas/CuerdaNegra6-1.png',
          '/images/cuerdas/CuerdaNegra.webp',
          '/images/cuerdas/CuerdaNegra6-3.png'
        ]
      },
      {
        name: 'CORDA ECOLÓGICA',
        img: '/images/cuerdas/CuerdaEco.png',
        video: "/videos/cuerdas/CuerdaE.mp4",
        link: '#',
<<<<<<< HEAD
        description: "Fabricada com polipropileno (PP) de alta qualidade, esta corda oferece uma ampla variedade de apresentações, calibres e cores, disponíveis em versões lisas ou combinadas, com reforço ou com marca. Sua versatilidade e resistência a tornam uma opção confiável para múltiplas aplicações, para uso em indústrias, fábricas, armazéns, mercados, ferragens, lojas de materiais e oficinas.",
=======
        description: "Fabricada com polipropileno (PP) de alta qualidade, esta corda oferece uma ampla variedade de apresentações, calibres e cores, disponíveis em versões lisas ou combinadas, com reforço ou com marca. Sua versatilidade e resistência a tornam uma opção confiável para múltiplas aplicações, para uso em indústrias, fábricas, armazéns, mercados de abastecimento, lojas de ferragens, oficinas e áreas de usinagem.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: { load: "3.240 m", mat: "PP-UV", weight: "18 kg", resist: "105 kg", charge: "3-8 mm" },
        gallery: [
          '/images/cuerdas/CuerdaEco1.png',
          '/images/cuerdas/CuerdaEco.png',
          '/images/cuerdas/CuerdaEco3.png'
        ]
      }
    ]
  },

  // =================================================
<<<<<<< HEAD
  // PÁGINA: RAFIAS
  // =================================================
  rafias: {
    meta_title: "Rafias | Grupo Ortiz",
=======
  // PÁGINA: RÁFIAS
  // =================================================
  rafias: {
    meta_title: "Ráfias | Grupo Ortiz",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    back_aria: "Voltar",
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      cal: "Calibre",
      yield: "Rendimento m",
      resist: "Resistência kg",
      usage: "Material"
    },

    products: [
      {
<<<<<<< HEAD
        name: "RAFIA DE AMARRAR",
        description: "Fabricada com polipropileno 100% virgem, esta rafia oferece alta resistência e excelente rendimento, mantendo suas propriedades físicas mesmo em condições de intempérie. Sua qualidade garante durabilidade e desempenho confiável em aplicações exigentes. É amplamente utilizada nos setores agrícola, avícola e de horticultura.",
=======
        name: "RÁFIA DE AMARRAÇÃO",
        description: "Fabricada com polipropileno 100% virgem, esta ráfia oferece alta resistência e excelente rendimento, mantendo suas propriedades físicas mesmo em condições de intempérie. Sua qualidade garante durabilidade e desempenho confiável em aplicações exigentes. É amplamente utilizada nos setores agrícola, avícola e de horticultura.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/rafias/atar.png",
        video: "/videos/rafia/fondoN.mp4",
        specs_values: {
          cal: "2-8 mm",
          yield: "90 kg",
          resist: "60-320 f",
          usage: "PP-UV"
        },
        gallery: [
          '/images/rafias/atar2.png',
          '/images/rafias/atar.png',
          '/images/rafias/atar3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: "RAFIA ECOLÓGICA",
        description: "Fabricada com polipropileno de alta qualidade, esta rafia oferece excelente resistência e mantém suas propriedades físicas mesmo em condições de intempérie. Seu rendimento confiável a torna uma opção ideal para aplicações agrícolas, avícolas e de horticultura.",
=======
        name: "RÁFIA ECOLÓGICA",
        description: "Fabricada com polipropileno de alta qualidade, esta ráfia oferece excelente resistência e mantém suas propriedades físicas mesmo em condições de intempérie. Seu desempenho confiável a torna uma opção ideal para aplicações agrícolas, avícolas e de horticultura.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/rafias/Eco.png",
        video: "/videos/rafia/fondoE.mp4",
        specs_values: {
          cal: "2-8",
          yield: "90-500 kg",
          resist: "59-255 f",
          usage: "PP-UV"
        },
        gallery: [
          '/images/rafias/Eco2.png',
          '/images/rafias/Eco.png',
          '/images/rafias/Eco3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: "RAFIA FIBRILADA PRETA",
        description: "Fabricada com polipropileno de alta qualidade, esta rafia oferece grande resistência e mantém suas propriedades físicas mesmo em condições de intempérie. Seu excelente rendimento a torna ideal para aplicações industriais, de ferragem e embalagem, bem como para os setores agrícola, avícola e de horticultura.",
=======
        name: "RÁFIA FIBRILADA PRETA",
        description: "Fabricada com polipropileno de alta qualidade, esta ráfia oferece grande resistência e mantém suas propriedades físicas mesmo em condições de intempérie. Seu excelente rendimento a torna ideal para aplicações industriais, de ferragens e de embalagem, assim como para os setores agrícola, avícola e de horticultura.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/rafias/negra.png",
        video: "/videos/rafia/fondoR.mp4",
        specs_values: {
          cal: "2-8",
          yield: "90-500 kg",
          resist: "59-255 f",
          usage: "PP-UV"
        },
        gallery: [
          '/images/rafias/negra2.png',
          '/images/rafias/negra.png',
          '/images/rafias/negra3.png'
        ]
      }
    ]
  },

  // =================================================
<<<<<<< HEAD
  // PÁGINA: SACOS DE REDE (ARPILLAS)
  // =================================================
 arpillas: {
=======
  // PÁGINA: SACOS DE MALHA
  // =================================================
  arpillas: {
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    meta_title: "Sacos de Malha | Grupo Ortiz",
    back_aria: "Voltar",
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      construction: "Construção",
      sizes: "Largura",
      colors: "Cores",
      features: "Tipo de fechamento"
    },

    products: [
      {
        name: 'SACO DE MALHA CIRCULAR',
<<<<<<< HEAD
        img: '/images/arpillas/arpilla.webp',
        video: "/videos/arpilla/circular.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção em ráfia, este saco de malha oferece alta resistência e excelente rendimento em aplicações de embalagem e armazenamento. Sua qualidade garante durabilidade e um desempenho confiável no manuseio de diversos produtos.",
=======
        img: '/images/arpillas/arpilla.png',
        video: "/videos/arpilla/circular.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia, este saco de malha oferece alta resistência e excelente desempenho em aplicações de embalagem e armazenamento. Sua qualidade garante durabilidade e desempenho confiável no manuseio de diversos produtos.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: {
          sizes: "23-70 cm",
          colors: "4",
          features: "Cordão"
        },
        gallery: [
          '/images/arpillas/circular2.png',
<<<<<<< HEAD
          '/images/arpillas/arpilla.webp',
=======
          '/images/arpillas/arpilla.png',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          '/images/arpillas/circular3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: 'SACO DE MALHA MONOFILAMENTO CIRCULAR',
        img: '/images/arpillas/arpilla2.webp',
        video: "/videos/arpilla/mono.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia/monofilamento, este saco de malha oferece alta resistência e excelente rendimento em aplicações de embalagem e armazenamento. Sua estrutura proporciona durabilidade e desempenho confiável no manuseio e proteção de diversos produtos.",
=======
        name: 'SACO DE MALHA MONOFILAMENTO',
        img: '/images/arpillas/arpilla2.png',
        video: "/videos/arpilla/mono.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia/monofilamento, este saco de malha oferece alta resistência e excelente desempenho em aplicações de embalagem e armazenamento. Sua estrutura proporciona durabilidade e desempenho confiável no manuseio e proteção de diversos produtos.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: {
          construction: "Monofilamento",
          sizes: "23-70 cm",
          colors: "2",
          features: "Cordão"
        },
        gallery: [
          '/images/arpillas/mono2.png',
<<<<<<< HEAD
          '/images/arpillas/arpilla2.webp',
=======
          '/images/arpillas/arpilla2.png',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          '/images/arpillas/mono3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: 'SACO DE MALHA COM COSTURA LATERAL',
        img: '/images/arpillas/arpilla3.webp',
=======
        name: 'SACO DE MALHA COSTURA LATERAL',
        img: '/images/arpillas/arpilla3.png',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        video: "/videos/arpilla/costura.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia/monofilamento, este saco de malha oferece alta resistência e excelente desempenho em aplicações de embalagem e armazenamento. Sua estrutura garante durabilidade e confiabilidade no manuseio de diferentes produtos.",
        specs_values: {
          type: "Lateral",
          construction: "Monofilamento",
          sizes: "23-60 cm",
          colors: "4",
          features: "Reforçado"
        },
        gallery: [
          '/images/arpillas/lateral1.png',
<<<<<<< HEAD
          '/images/arpillas/arpilla3.webp',
=======
          '/images/arpillas/arpilla3.png',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          '/images/arpillas/lateral3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: 'SACO DE MALHA COM ETIQUETA LAMINADA',
        img: '/images/arpillas/arpilla4.webp',
        video: "/videos/arpilla/etiqueta.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia/ráfia, este saco de malha oferece alta resistência e excelente desempenho em processos de embalagem e armazenamento. Seu tecido garante durabilidade e confiabilidade para aplicações exigentes, tanto no mercado nacional quanto de exportação.",
=======
        name: 'SACO DE MALHA ETIQUETA LAMINADA',
        img: '/images/arpillas/arpilla4.png',
        video: "/videos/arpilla/etiqueta.mp4",
        link: '#',
        description: "Fabricado com polipropileno 100% virgem e construção ráfia/ráfia, este saco de malha oferece alta resistência e excelente desempenho em processos de embalagem e armazenamento. Seu tecido garante durabilidade e confiabilidade para aplicações exigentes tanto no mercado nacional quanto de exportação.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: {
          type: "Laminado",
          construction: "Ráfia",
          sizes: "23-70 cm",
          colors: "4",
          features: "Cordão"
        },
        gallery: [
          '/images/arpillas/laminado1.png',
<<<<<<< HEAD
          '/images/arpillas/arpilla4.webp',
=======
          '/images/arpillas/arpilla4.png',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          '/images/arpillas/laminado3.png'
        ]
      }
    ]
<<<<<<< HEAD
},
=======
  },
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc

  // =================================================
  // PÁGINA: SACOS
  // =================================================
  sacos: {
    meta_title: "Sacos | Grupo Ortiz",
<<<<<<< HEAD
    back_aria: "Voltar para produtos",
=======
    back_aria: "Voltar aos produtos",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      load: "Largura",
      unit: "Comprimento",
      mat: "Material",
      weight: "Resistência"
    },

    products: [
      {
<<<<<<< HEAD
        name: 'SACO DE RAFIA SEM LAMINAÇÃO',
=======
        name: 'SACO DE RÁFIA SEM LAMINAÇÃO',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: '/images/sacos/saco2.png',
        model: '/models/saco_blanco.glb',
        video: "/videos/saco/slaminar.mp4",
        link: '#',
<<<<<<< HEAD
        description: "Fabricados com fitas de polipropileno entrelaçadas, os sacos de rafia sem laminação oferecem grande resistência e excelente durabilidade em aplicações de embalagem e armazenamento. Sua estrutura suporta cargas pesadas sem romper, garantindo desempenho confiável em trabalhos exigentes.",
=======
        description: "Fabricados com fitas de polipropileno entrelaçadas, os sacos de ráfia sem laminação oferecem grande resistência e excelente durabilidade em aplicações de embalagem e armazenamento. Sua estrutura permite suportar cargas pesadas sem romper, garantindo um desempenho confiável em trabalhos exigentes.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: {
          load: "35-80 cm",
          unit: "49-115 cm",
          mat: "PP",
          weight: "120-200 kgf"
        },
        gallery: [
          '/images/sacos/slaminado1.png',
          '/images/sacos/saco2.png',
          '/images/sacos/slaminado3.png'
        ]
      },
      {
        name: 'SACO TRANSPARENTE',
        img: '/images/sacos/saco.png',
        video: "/videos/saco/transp.mp4",
        link: '#',
<<<<<<< HEAD
        description: "Fabricados com fitas de polipropileno e acabamento transparente, estes sacos oferecem alta resistência e permitem excelente visualização do produto embalado. Sua estrutura garante durabilidade e desempenho confiável em aplicações de armazenamento e transporte.",
=======
        description: "Fabricados com fitas de polipropileno e acabamento transparente, estes sacos oferecem alta resistência e permitem uma excelente visualização do produto embalado. Sua estrutura garante durabilidade e desempenho confiável em aplicações de armazenamento e transporte.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        specs_values: {
          load: "35-80 kg",
          unit: "49-115 cm",
          mat: "PP",
          weight: "120-200 kgf"
        },
        gallery: [
          '/images/sacos/laminado2.png',
          '/images/sacos/saco.png',
          '/images/sacos/laminado3.png'
        ]
      },
      {
<<<<<<< HEAD
        name: 'SACO DE RAFIA ECOLÓGICO',
        img: '/images/sacos/saco3.png',
        video: "/videos/saco/eco.mp4",
        link: '#',
        description: "Fabricados com material reciclado proveniente dos resíduos do próprio processo de produção, estes sacos oferecem resistência e boa durabilidade a um custo mais acessível. Sua fabricação permite desempenho confiável em aplicações gerais de embalagem e armazenamento.",
        specs_values: {
          load: "45-80 kg",
=======
        name: 'SACO DE RÁFIA ECOLÓGICO',
        img: '/images/sacos/saco3.png',
        video: "/videos/saco/eco.mp4",
        link: '#',
        description: "Fabricados com material reciclado proveniente da sobra do próprio processo de produção, estes sacos oferecem resistência e boa durabilidade a um custo mais acessível. Sua fabricação permite um desempenho confiável em aplicações gerais de embalagem e armazenamento.",
        specs_values: {
          load: "30-80 kg",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          unit: "49-115 cm",
          mat: "PP",
          weight: "120-200 kgf"
        },
        gallery: [
          '/images/sacos/eco2.png',
          '/images/sacos/saco3.png',
          '/images/sacos/eco3.png'
        ]
      }
    ]
  },

  // =================================================
<<<<<<< HEAD
  // PÁGINA: CANTONEIRAS (ESQUINEROS)
=======
  // PÁGINA: CANTONEIRAS
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
  // =================================================
  esquineros: {
    meta_title: "Cantoneiras | Grupo Ortiz",
    back_aria: "Voltar",
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      tab:      "Aba",
      thick:    "Espessura",
      length:   "Comprimento",
      tabyd:    "Aba (yd)",
      thickyd:  "Espessura (yd)",
      lengthyd: "Comprimento (yd)"
    },

    products: [
      {
        name: "CANTONEIRA KRAFT MARROM",
<<<<<<< HEAD
        description: "Fabricada para proteger bordas e cantos durante o transporte e armazenamento, esta cantoneira distribui a pressão de forma uniforme, evitando deformações e danos na mercadoria. Sua estrutura oferece resistência e estabilidade em aplicações de embalagem exigentes.",
=======
        description: "Fabricada para proteger bordas e cantos durante o transporte e armazenamento, esta cantoneira distribui a pressão de maneira uniforme, evitando deformações e danos na mercadoria. Sua estrutura oferece resistência e estabilidade em aplicações de embalagem exigentes.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/esquinero/esquinero.png",
        video: "/videos/esquinero/esquinero.mp4",
        link: "#",
        specs_values: {
<<<<<<< HEAD
          tab:    "1,5 pol",
          thick:  "0,08 mm",
          length: "11,81 cm"
=======
          tab:    "1.5",
          thick:  "0.08",
          length: "11.81"
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        },
        gallery: [
          '/images/esquinero/esquinero2.png',
          '/images/esquinero/esquinero.png',
          '/images/esquinero/esquinero3.png'
        ]
      },
      {
        name: "CANTONEIRA KRAFT BRANCA",
<<<<<<< HEAD
        description: "Fabricada para proteger bordas e cantos durante o transporte e armazenamento, esta cantoneira distribui a pressão de forma uniforme, evitando deformações e danos na mercadoria. Sua estrutura oferece resistência e estabilidade em aplicações de embalagem exigentes.",
=======
        description: "Fabricada para proteger bordas e cantos durante o transporte e armazenamento, esta cantoneira distribui a pressão de maneira uniforme, evitando deformações e danos na mercadoria. Sua estrutura oferece resistência e estabilidade em aplicações de embalagem exigentes.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/esquinero/esquinerob.png",
        video: "/videos/esquinero/esquinero.mp4",
        link: "#",
        specs_values: {
<<<<<<< HEAD
          tab:    "1,5 pol",
          thick:  "0,08 mm",
          length: "11,81 cm"
=======
          tab:    "1.5",
          thick:  "0.08",
          length: "11.81"
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        },
        gallery: [
          '/images/esquinero/esquinerob2.png',
          '/images/esquinero/esquinerob.png',
          '/images/esquinero/esquinerob3.png'
        ]
      }
    ]
  },

  // =================================================
  // PÁGINA: EMBALAGENS FLEXÍVEIS
  // =================================================
  flexible_packaging: {
    meta_title: "Embalagens Flexíveis | Grupo Ortiz",
<<<<<<< HEAD
    back_aria: "Voltar para produtos",
=======
    back_aria: "Voltar aos produtos",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    specs_title: "ESPECIFICAÇÕES TÉCNICAS",

    specs_labels: {
      lamination: "Laminação",
      finish:     "Acabamento",
      size:       "Medidas até",
      zipper:     "Zipper",
      type:       "Tipo"
    },

    products: [
      {
        name: "BOBINA IMPRESSA",
        description: "Nossas bobinas contam com grande variedade em laminações, calibres e acabamentos. Com opção de impressão até 10 tintas e 133 linhas por polegada. Desenvolvimento máximo: 1.140 mm. Largura máxima de impressão: 1.450 mm. Compatíveis com maquinário de envase automático para otimizar a eficiência de produção.",
        img: "/images/flexible/bobina-impresa.png",
        video: "/videos/flexible/bobinaf.mp4",
        gallery: [
          "/images/flexible/bobina-impresa-1.png",
          "/images/flexible/bobina-impresa.png",
          "/images/flexible/bobina-impresa-3.png"
        ],
        specs_values: {
          lamination: "3 Tipos",
          finish:     "Variados",
          size:       "1.450 mm",
          zipper:     "N/A",
          type:       "Bobina"
        }
      },
      {
        name: "BOLSA STAND UP",
<<<<<<< HEAD
        description: "Bolsas stand-up pouch versáteis com estrutura laminada e alta barreira contra umidade e oxigênio. Ideais para alimentos secos ou úmidos, pós, líquidos, cosméticos e químicos. Disponíveis em acabamentos Natural, Fosco e Metalizado, em tamanhos de 150 g até 1 kg, com opção de fecho zipper e janela.",
=======
        description: "Bolsas stand-up pouch versáteis com estrutura laminada e alta barreira contra umidade e oxigênio. Ideais para alimentos secos ou úmidos, pós, líquidos, cosméticos e químicos. Disponíveis em acabamentos Natural, Fosco e Metalizado, em tamanhos de 150 g até 1 kg, com opção de fechamento zipper e janela.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/flexible/standup-generica.png",
        video: "/videos/flexible/standup.mp4",
        gallery: [
          "/images/flexible/standup-generica-2.png",
          "/images/flexible/standup-generica.png",
          "/images/flexible/standup-generica-3.png"
        ],
        specs_values: {
          lamination: "Laminado",
          finish:     "3 Tipos",
          size:       "1 kg",
          zipper:     "Sim / Não",
          type:       "Bolsa"
        }
      },
      {
<<<<<<< HEAD
        name: "STAND UP POUCH",
        description: "Linha de bolsas com designs decorativos atraentes: Frutas Vermelhas, Flores, Frutas, Espigas, Presente Azul e Presente Rosa. Fecho tipo zipper, estrutura resistente e acabamentos Natural ou Metalizado. Disponíveis em tamanhos de 150 g até 1 kg. Ideais para quem busca uma embalagem de alta qualidade e apelo visual.",
=======
        name: "STAND UP POUCH X ORIGANICS",
        description: "Linha de bolsas com designs decorativos atraentes: Frutas Vermelhas, Flores, Frutas, Espigas, Presente Azul e Presente Rosa. Fechamento tipo zipper, estrutura resistente e acabamentos Natural ou Metalizado. Disponíveis em tamanhos de 150 g até 1 kg. Ideais para quem busca uma embalagem de alta qualidade e apelo visual.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        img: "/images/flexible/standup-origanics.png",
        video: "/videos/flexible/standup-origanics.mp4",
        gallery: [
          "/images/flexible/standup-origanics-2.png",
          "/images/flexible/standup-origanics.png",
          "/images/flexible/standup-origanics-3.png"
        ],
        specs_values: {
          lamination: "2 Tipos",
          finish:     "Presente",
          size:       "1 kg",
          zipper:     "Sim",
          type:       "Bolsa impressa"
        }
      },
      {
        name: "BOLSA ALTO VÁCUO",
        description: "Projetadas para maximizar a frescura e vida útil de carnes, queijos, embutidos e produtos frescos. Seu selamento hermético elimina o ar, retém as propriedades naturais do produto e evita a perda de sabor, textura e qualidade. Fabricadas com materiais de alta resistência e barreira.",
        img: "/images/flexible/bolsa-alto-vacio.png",
        video: "/videos/flexible/bolsa-alto-vacio.mp4",
        gallery: [
          "/images/flexible/bolsa-alto-vacio-1.png",
          "/images/flexible/bolsa-alto-vacio.png",
          "/images/flexible/bolsa-alto-vacio-3.png"
        ],
        specs_values: {
          lamination: "Multicamada",
<<<<<<< HEAD
          finish:     "Transparente",
=======
          finish:     "Clara",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          size:       "Produto",
          zipper:     "Não",
          type:       "Bolsa"
        }
      }
    ]
  },

  // =================================================
  // PÁGINA: DISTRIBUIDOR (Landing Completa)
  // =================================================
  distribuidor: {
    meta_title: "Distribuidor Grupo Ortiz | Parceiro Oficial",
    hero: {
      subtitle: "Portal Atacadista",
      title: "Multiplique <br>seus <span>Lucros</span>",
      desc: "Distribua produtos de alta demanda com o respaldo do fabricante líder. Estoque garantido, sem intermediários e logística em 24h.",
      cta: "Começar Agora"
    },
    cards: [
<<<<<<< HEAD
      { icon: "ri-stack-line",        title: "Estoque Total",   desc: "Capacidade para atender grandes pedidos instantaneamente. Seu armazém sempre abastecido." },
      { icon: "ri-truck-line",        title: "Entregas em 24h", desc: "Logística própria. Seus clientes não esperam, entregamos em tempo recorde."              },
      { icon: "ri-shield-check-line", title: "Garantia",        desc: "Trocas físicas sem burocracia nem perguntas. Respaldo total de marca."                  },
      { icon: "ri-line-chart-line",   title: "Melhor Margem",   desc: "Preços diretos de fábrica projetados para maximizar seu lucro líquido."                  }
    ],
    stats: [
      { val: 25, symbol: "k", label: "Toneladas Mensais"  },
      { val: 35, symbol: "+", label: "Anos de História"   },
      { val: 15, symbol: "M", label: "Vendas Totais"      }
    ],
    form: {
      title: "Solicitação <br>de Cadastro",
      desc: "Junte-se à rede. Preencha seu perfil para receber zona e lista de preços preferencial.",
      support_label: "SUPORTE DIRETO",
      labels: {
        name:     "Nome do Contato",
=======
      { icon: "ri-stack-line",        title: "Estoque Total",    desc: "Capacidade para atender grandes pedidos instantaneamente. Seu depósito sempre cheio." },
      { icon: "ri-truck-line",        title: "Envios em 24h",    desc: "Logística própria. Seus clientes não esperam, entregamos em tempo recorde." },
      { icon: "ri-shield-check-line", title: "Garantia",         desc: "Trocas físicas sem burocracia nem perguntas. Respaldo total da marca." },
      { icon: "ri-line-chart-line",   title: "Melhor Margem",    desc: "Preços diretos de fábrica projetados para maximizar seu lucro líquido." }
    ],
    stats: [
      { val: 25, symbol: "k", label: "Toneladas Mensais" },
      { val: 35, symbol: "+", label: "Anos de História" },
      { val: 15, symbol: "M", label: "Vendas Totais" }
    ],
    form: {
      title: "Solicitação <br>de Cadastro",
      desc: "Junte-se à rede. Complete seu perfil para atribuição de zona e lista de preços preferencial.",
      support_label: "SUPORTE DIRETO",
      labels: {
        name:     "Nome de Contato",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        business: "Razão Social",
        whatsapp: "WhatsApp",
        email:    "E-mail",
        products: "PRODUTOS DE INTERESSE"
      },
<<<<<<< HEAD
      products_list: ["Sacos", "Flexíveis", "Rafia", "Cantoneira", "Cordas", "Stretch", "Outro", "Todos"],
=======
      products_list: ["Sacos", "Flexíveis", "Ráfia", "Cantoneira", "Cordas", "Stretch", "Outro", "Todos"],
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      btn:         "ENVIAR SOLICITAÇÃO",
      success_msg: "Solicitação Enviada"
    }
  },

  // =================================================
  // PÁGINA: QUEM SOMOS
  // =================================================
  quienes_somos: {
    meta_title: "Quem Somos | Grupo Ortiz",

    timeline: {
<<<<<<< HEAD
      title_white:   "NOSSA",
      title_orange:  "TRAJETÓRIA",
      nav_prev:      "Anterior",
      nav_next:      "Próximo",
      video_bg:      "/videos/background.mp4",
      video_bg_webm: "",
      video_poster:  "",
      events: [
        { year: "1959", title: "O Início",                  short: "Fundação em Morelia",    img: "/images/tiempo/timeline-1959.webp",  description: "Desde 1959, o Grupo Ortiz fez parte do desenvolvimento industrial do México. Fundado em Morelia por Nicandro Ortiz, o grupo nasceu com uma visão firme: combinar tecnologia de ponta com o talento e a dedicação de sua equipe para construir uma empresa sólida, inovadora e comprometida com a qualidade." },
        { year: "1970", title: "Expansão Industrial",       short: "Sacos e redes",          img: "/images/tiempo/timeline-1970.webp",  description: "Em 1970, iniciamos a produção de sacos e redes de polipropileno, marcando uma etapa chave em nosso crescimento industrial. Este passo estratégico fortaleceu nossa capacidade operacional, ampliou nossa participação comercial e consolidou nossa presença no mercado nacional." },
        { year: "1985", title: "Inovação Tecnológica",      short: "Maquinário europeu",     img: "/images/tiempo/timeline-1985.webp",  description: "Em 1985, incorporamos maquinário europeu de última geração, fortalecendo nossa infraestrutura industrial e otimizando nossos processos produtivos. Este investimento estratégico elevou nossos padrões de qualidade, aumentou a eficiência operacional e reafirmou nosso compromisso com a inovação tecnológica." },
        { year: "1995", title: "Diversificação",            short: "Novas linhas",           img: "/images/tiempo/timeline-1995.webp",  description: "Em 1995, ampliamos nossas linhas de produção incorporando stretch film, embalagens flexíveis e produtos especializados para a indústria. Esta expansão estratégica diversificou nosso portfólio, fortaleceu nossa competitividade no setor e nos permitiu atender novas demandas do mercado nacional." },
        { year: "2005", title: "Expansão Internacional",    short: "América e Europa",       img: "/images/tiempo/timeline-2005.webp",  description: "Em 2005, iniciamos exportações para a América e a Europa, marcando um passo decisivo em nossa expansão internacional. Esta conquista posicionou a empresa como referência na indústria de polímeros plásticos, fortalecendo nossa presença global e consolidando nossa competitividade em mercados internacionais." },
        { year: "2015", title: "Sustentabilidade",          short: "Planta de reciclagem",   img: "/images/tiempo/timeline-2015.webp",  description: "Em 2015, implementamos uma planta de reciclagem e fortalecemos nossos programas de sustentabilidade, reafirmando nosso compromisso com o meio ambiente. Esta iniciativa estratégica otimizou o aproveitamento de recursos, impulsionou práticas responsáveis e consolidou nossa visão de crescimento." },
        { year: "2026", title: "Presente",                  short: "Líder industrial",       img: "/images/tiempo/timeline-2026.webp",  description: "Em 2026, contamos com 17 plantas de produção, mais de 4.000 colaboradores e uma capacidade anual de 220.000 toneladas. Este crescimento sustentado nos consolida como líderes na indústria do plástico, respaldados por uma infraestrutura sólida, talento humano especializado e uma visão estratégica orientada ao futuro." }
=======
      title_white: "NOSSA",
      title_orange: "TRAJETÓRIA",
      nav_prev: "Anterior",
      nav_next: "Próximo",
      events: [
        {
          year: "1959",
          title: "O Começo",
          short: "Fundação em Morelia",
          img: "tiempo/timeline-1959.webp",
          description: "Desde 1959, o Grupo Ortiz faz parte do desenvolvimento industrial do México. Fundado em Morelia por Nicandro Ortiz, o grupo nasceu com uma visão firme: combinar tecnologia de ponta com o talento e a dedicação de sua equipe para construir uma empresa sólida, inovadora e comprometida com a qualidade."
        },
        {
          year: "1970",
          title: "Expansão Industrial",
          short: "Sacos e malhas",
          img: "tiempo/timeline-1970.webp",
          description: "Em 1970, iniciamos a produção de sacos e malhas de polipropileno, marcando uma etapa-chave em nosso crescimento industrial. Este passo estratégico fortaleceu nossa capacidade operacional, ampliou nossa participação comercial e consolidou nossa presença no mercado nacional."
        },
        {
          year: "1985",
          title: "Inovação Tecnológica",
          short: "Maquinário europeu",
          img: "tiempo/timeline-1985.webp",
          description: "Em 1985, incorporamos maquinário europeu de última geração, fortalecendo nossa infraestrutura industrial e otimizando nossos processos produtivos. Este investimento estratégico elevou nossos padrões de qualidade, aumentou a eficiência operacional e reafirmou nosso compromisso com a inovação tecnológica."
        },
        {
          year: "1995",
          title: "Diversificação",
          short: "Novas linhas",
          img: "tiempo/timeline-1995.webp",
          description: "Em 1995, ampliamos nossas linhas de produção incorporando stretch film, embalagens flexíveis e produtos especializados para a indústria. Esta expansão estratégica diversificou nosso portfólio, fortaleceu nossa competitividade no setor e nos permitiu atender novas demandas do mercado nacional."
        },
        {
          year: "2005",
          title: "Expansão Internacional",
          short: "América e Europa",
          img: "tiempo/timeline-2005.webp",
          description: "Em 2005, iniciamos exportações para América e Europa, marcando um passo decisivo em nossa expansão internacional. Esta conquista posicionou a empresa como referência na indústria de polímeros plásticos, fortalecendo nossa presença global e consolidando nossa competitividade em mercados internacionais."
        },
        {
          year: "2015",
          title: "Sustentabilidade",
          short: "Planta de reciclagem",
          img: "tiempo/timeline-2015.webp",
          description: "Em 2015, implementamos uma planta de reciclagem e fortalecemos nossos programas de sustentabilidade, reafirmando nosso compromisso com o meio ambiente. Esta iniciativa estratégica otimizou o aproveitamento de recursos, impulsionou práticas responsáveis e consolidou nossa visão de crescimento."
        },
        {
          year: "2026",
          title: "Presente",
          short: "Líder industrial",
          img: "tiempo/timeline-2026.webp",
          description: "Em 2026, contamos com 17 plantas de produção, mais de 4.000 colaboradores e uma capacidade anual de 220.000 toneladas. Este crescimento sustentado nos consolida como líderes na indústria do plástico, respaldados por uma infraestrutura sólida, talento humano especializado e uma visão estratégica orientada ao futuro."
        }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    filosofia: {
      label: "Nossos Princípios",
      title: "Filosofia GO",
<<<<<<< HEAD
      img:   "/images/about/GO.webp",
=======
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      items: [
        "Obsessão pela satisfação do cliente, não pela concorrência.",
        "Paixão pela invenção e inovação constante.",
        "Excelência operacional em cada processo.",
<<<<<<< HEAD
        "Pensamento de longo prazo com resultados imediatos.",
        "Ser o melhor empregador e o local de trabalho mais seguro do planeta."
=======
        "Pensamento a longo prazo com resultados imediatos.",
        "Ser o melhor empregador e o lugar de trabalho mais seguro do planeta."
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    vision: {
      label: "Para onde vamos",
      title: "Visão",
<<<<<<< HEAD
      img:   "/images/about/GO2.webp",
=======
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      items: [
        "Ser a empresa do planeta mais orientada ao cliente.",
        "Oferecer toda solução integrada para qualquer negócio.",
        "Ser a única solução em embalagens para qualquer negócio do planeta.",
        "Crescer com presença global sem perder o foco humano."
      ]
    },

    infraestructura: {
      title_white:  "Infraestrutura",
<<<<<<< HEAD
      title_orange: "que nos sustenta",
      stats: [
        { number: "13",     label: "Plantas de Produção",     desc: "Instalações estrategicamente localizadas para atender mercados nacionais e internacionais.", icon: "number" },
        { number: "+3.000", label: "Colaboradores",           desc: "Equipe especializada que impulsiona cada processo produtivo.", icon: "number" },
        { number: "260",    label: "Unidades Logísticas",     desc: "Frota própria que garante distribuição eficiente e entregas seguras em nível nacional e internacional.", icon: "number" },
        { number: "Global", label: "Presença Internacional",  desc: "Exportação e distribuição nas Américas e na Europa.", icon: "globe" }
=======
      title_orange: "que respalda",
      stats: [
        { number: "10",      label: "Plantas de Produção",    desc: "Instalações estrategicamente localizadas para atender mercados nacionais e internacionais.", icon: "number" },
        { number: "+3.000",  label: "Colaboradores",          desc: "Equipe especializada que impulsiona cada processo produtivo.", icon: "number" },
        { number: "260",     label: "Unidades Logísticas",    desc: "Frota própria que garante distribuição eficiente e entregas seguras a nível nacional e internacional.", icon: "number" },
        { number: "Global",  label: "Presença Internacional", desc: "Exportação e distribuição na América e Europa.", icon: "globe" }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    plantas: {
<<<<<<< HEAD
      title:           "Nossas Plantas",
      subtitle:        "13 Plantas de Produção",
      map_img:         "/images/about/mexico_map.png",
      layer_michoacan: "/images/about/michoacan_layer.png",
      layer_monterrey: "/images/about/monterrey_layer.png",
      layer_both:      "/images/about/both_states_layer.png",
      locations: [
        { key: "monterrey", number: "1 PLANTA",    badge: "Monterrey, Nuevo León" },
        { key: "michoacan", number: "12 PLANTAS",  badge: "Morelia, Michoacán"    }
=======
      title:    "Nossas Plantas",
      subtitle: "17 Plantas de Produção",
      locations: [
        { key: "monterrey", number: "1 PLANTA",    badge: "Monterrey, Nuevo León" },
        { key: "michoacan", number: "16 PLANTAS",   badge: "Morelia, Michoacán" }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    instalaciones: {
      title_white:  "NOSSAS",
      title_orange: "INSTALAÇÕES",
<<<<<<< HEAD
      subtitle:     "Visitas Virtuais 360°",
      badge_soon:   "Em breve",
      badge_tour:   "Ver visita",
      btn_tour:     "Ver Tour 3D",
      btn_soon:     "Em breve",
      items: [
        { id: "extrusoras", num: "01", title: "Stretch Film",          tag: "Morelia, Mich.", desc: "Linhas de extrusão de alta capacidade onde o polipropileno é transformado em fio plano de precisão.",                      thumb: "/images/virtual/RT.webp", link: "https://my.matterport.com/show/?m=YoM2tyXMeyb&ss=2&sr=2.97,.12&play=1&qs=1&ts=1", soon: true  },
        { id: "telares",    num: "02", title: "Sacos de Rede",         tag: "Morelia, Mich.", desc: "Teares de última geração que tecem o fio para produzir tecido de polipropileno com máxima uniformidade.",                  thumb: "/images/virtual/RA.webp", link: "https://my.matterport.com/show/?m=2xCe1VajMjj&ss=1&sr=2.28,-1.47&play=1&qs=1&ts=1", soon: false },
        { id: "laminado",   num: "03", title: "Laminação e Impressão", tag: "Morelia, Mich.", desc: "Área de laminação e flexografia onde os sacos recebem acabamentos, impressão e tratamento final de qualidade.",             thumb: "/images/virtual/RS.webp", link: "", soon: true  },
        { id: "reciclado",  num: "04", title: "Planta de Reciclagem",  tag: "Morelia, Mich.", desc: "Nosso centro de reciclagem de polipropileno, comprometido com a economia circular e o meio ambiente.",                      link: "", soon: true  }
=======
      subtitle:     "Tours Virtuais 360°",
      badge_soon:   "Em breve",
      badge_tour:   "Ver tour",
      btn_tour:     "Ver Tour 3D",
      btn_soon:     "Em breve",
      items: [
        {
          id: "extrusoras", num: "01",
          title: "Stretch Film",
          tag:   "Morelia, Mich.",
          desc:  "Linhas de extrusão de alta capacidade onde o polipropileno é transformado em fio plano de precisão.",
          thumb: "/images/virtual/RT.webp",
          link:  "https://my.matterport.com/show/?m=YoM2tyXMeyb&ss=2&sr=2.97,.12&play=1&qs=1&ts=1",
          soon:  true
        },
        {
          id: "telares", num: "02",
          title: "Sacos de Malha",
          tag:   "Morelia, Mich.",
          desc:  "Teares de última geração que tecem o fio para produzir tecido de polipropileno com máxima uniformidade.",
          link:  "https://my.matterport.com/show/?m=2xCe1VajMjj&ss=1&sr=2.28,-1.47&play=1&qs=1&ts=1",
          thumb: "/images/virtual/RA.webp",
          soon:  false
        },
        {
          id: "laminado", num: "03",
          title: "Laminação e Impressão",
          tag:   "Morelia, Mich.",
          desc:  "Área de laminação e flexografia onde os sacos recebem acabamentos, impressão e tratamento final de qualidade.",
          link:  "",
          thumb: "/images/virtual/RS.webp",
          soon:  true
        },
        {
          id: "reciclado", num: "04",
          title: "Planta de Reciclagem",
          tag:   "Morelia, Mich.",
          desc:  "Nosso centro de reciclagem de polipropileno, comprometido com a economia circular e o meio ambiente.",
          link:  "",
          soon:  true
        }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    capacidad: {
      title:         "Capacidade Instalada",
      subtitle:      "Infraestrutura de Alto Desempenho",
      planta_label:  "PLANTA",
      plantas_label: "PLANTAS",
      items: [
<<<<<<< HEAD
        { num: "04", label: "Casacos", width: 100, delay: 0 },
        { num: "02", label: "Sacos de Rede",       width: 50,  delay: 100 },
        { num: "01", label: "Corda",               width: 25,  delay: 200 },
        { num: "03", label: "Stretch Film",        width: 50,  delay: 300 },
        { num: "01", label: "Embalagem Flexível",  width: 25,  delay: 400 },
        { num: "01", label: "Reciclagem",          width: 25,  delay: 500 },
        { num: "03", label: "Cantoneiras",         width: 75,  delay: 600 },
        { num: "01", label: "Frete",               width: 25,  delay: 700 },
        { num: "01", label: "Descartáveis",        width: 25,  delay: 800 },
        { num: "01", label: "Bolsas",              width: 25,  delay: 900 }
=======
        { num: "04", label: "Produção de Sacos",         width: 100, delay: 0   },
        { num: "02", label: "Produção de Sacos de Malha", width: 50,  delay: 100 },
        { num: "01", label: "Corda e Ráfia",              width: 25,  delay: 200 },
        { num: "02", label: "Stretch Film",               width: 50,  delay: 300 },
        { num: "01", label: "Embalagens Flexíveis",       width: 25,  delay: 400 },
        { num: "01", label: "Reciclagem",                 width: 25,  delay: 500 },
        { num: "03", label: "Cantoneiras",                width: 75,  delay: 600 },
        { num: "01", label: "Fita de Amarração",          width: 25,  delay: 700 },
        { num: "01", label: "Descartáveis",               width: 25,  delay: 800 },
        { num: "01", label: "Bolsas",                     width: 25,  delay: 900 }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    valores: {
      title:    "Nossos Valores",
<<<<<<< HEAD
      subtitle: "Os pilares de nossa cultura",
      items: [
        { title: "Responsabilidade", description: "Cumprimos nossos compromissos com ética e profissionalismo, sendo conscientes do impacto de nossas ações em clientes, colaboradores e comunidades." },
        { title: "Confiança",        description: "Construímos relações sólidas baseadas em transparência, honestidade e cumprimento de promessas, gerando segurança em cada interação."               },
        { title: "Paixão",           description: "Amamos o que fazemos e refletimos isso em cada produto, processo e inovação, impulsionando a excelência com entusiasmo e dedicação genuína."        },
        { title: "Perseverança",     description: "Enfrentamos desafios com determinação e constância, mantendo-nos firmes em nossos objetivos até alcançar resultados extraordinários."                },
        { title: "Disciplina",       description: "Seguimos processos rigorosos e padrões de qualidade com ordem e método, garantindo consistência e excelência em cada entrega."                      },
        { title: "Proatividade",     description: "Antecipamos necessidades e agimos antes que os problemas surjam, criando soluções inovadoras que geram valor contínuo."                             },
        { title: "Respeito",         description: "Valorizamos a diversidade, dignidade e contribuição de cada pessoa, promovendo um ambiente de colaboração, inclusão e tratamento igualitário."      }
=======
      subtitle: "Os pilares da nossa cultura",
      items: [
        { title: "Responsabilidade", description: "Cumprimos nossos compromissos com ética e profissionalismo, sendo conscientes do impacto de nossas ações em clientes, colaboradores e comunidades." },
        { title: "Confiança",        description: "Construímos relações sólidas baseadas na transparência, honestidade e cumprimento de promessas, gerando segurança em cada interação." },
        { title: "Paixão",           description: "Amamos o que fazemos e refletimos isso em cada produto, processo e inovação, impulsionando a excelência com entusiasmo e dedicação genuína." },
        { title: "Perseverança",     description: "Enfrentamos desafios com determinação e constância, mantendo-nos firmes em nossos objetivos até alcançar resultados extraordinários." },
        { title: "Disciplina",       description: "Seguimos processos rigorosos e padrões de qualidade com ordem e método, garantindo consistência e excelência em cada entrega." },
        { title: "Proatividade",     description: "Antecipamos necessidades e tomamos ação antes que surjam problemas, criando soluções inovadoras que geram valor contínuo." },
        { title: "Respeito",         description: "Valorizamos a diversidade, dignidade e contribuição de cada pessoa, fomentando um ambiente de colaboração, inclusão e tratamento equitativo." }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    }
  },

  // =================================================
  // RODAPÉ
  // =================================================
  footer: {
    about_us:         "Quem somos",
    about:            "Sobre",
    social_impact:    "Impacto Social",
    customer_service: "Atendimento ao Cliente",
    be_distributor:   "Ser distribuidor",
    catalog:          "Catálogo",
    cta_button:       "Quero ser Distribuidor",
    rights:           "Todos os direitos reservados."
  },

  // =================================================
  // PÁGINA: IMPACTO SOCIAL
  // =================================================
  impacto_social: {
    page_title: "Impacto Social | Grupo Ortiz",

    hero: {
      eyebrow:          "IMPACTO SOCIAL",
<<<<<<< HEAD
      title_top:        "Construímos Juntos",
      title_bottom:     "UM MUNDO MELHOR",
      subtitle:         "Apoiamos lares, empoderamos mulheres, damos segundas chances e cuidamos do planeta. Cada passo que damos busca transformar vidas e construir um futuro cheio de esperança.",
      stat_female:      "% Quadro Feminino",
      stat_recycled:    "Toneladas Recicladas",
      stat_initiatives: "Iniciativas Ativas",
      video:            "/videos/waves2.mp4",
=======
      title_top:    "Construímos Juntos",
      title_bottom: "UM MUNDO MELHOR",
      subtitle:         "Apoiamos lares, empoderamos mulheres, damos segundas oportunidades e cuidamos do planeta. Cada passo que damos busca transformar vidas e construir um futuro cheio de esperança.",
      stat_female:      "% Quadro Feminino",
      stat_recycled:    "Toneladas Recicladas",
      stat_initiatives: "Iniciativas Ativas"
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    },

    ods: {
      title:       "NOSSO NORTE",
      subtitle:    "Agenda 2030",
<<<<<<< HEAD
      description: "Somos guiados pelos Objetivos de Desenvolvimento Sustentável da ONU para construir um mundo mais justo, próspero e sustentável.",
      cards: [
        { n: 1,  title: "Fim da Pobreza",               link: "https://sdgs.un.org/es/goals/goal1",  img: "/images/odc/1.png"  },
        { n: 2,  title: "Fome Zero",                    link: "https://sdgs.un.org/es/goals/goal2",  img: "/images/odc/2.png"  },
        { n: 3,  title: "Saúde e Bem-estar",            link: "https://sdgs.un.org/es/goals/goal3",  img: "/images/odc/3.png"  },
        { n: 4,  title: "Educação de Qualidade",        link: "https://sdgs.un.org/es/goals/goal4",  img: "/images/odc/4.png"  },
        { n: 5,  title: "Igualdade de Gênero",          link: "https://sdgs.un.org/es/goals/goal5",  img: "/images/odc/5.png"  },
        { n: 6,  title: "Água Potável e Saneamento",    link: "https://sdgs.un.org/es/goals/goal6",  img: "/images/odc/6.png"  },
        { n: 7,  title: "Energia Acessível e Limpa",    link: "https://sdgs.un.org/es/goals/goal7",  img: "/images/odc/7.png"  },
        { n: 8,  title: "Trabalho Decente",             link: "https://sdgs.un.org/es/goals/goal8",  img: "/images/odc/8.png"  },
        { n: 9,  title: "Indústria e Inovação",         link: "https://sdgs.un.org/es/goals/goal9",  img: "/images/odc/9.png"  },
        { n: 10, title: "Redução das Desigualdades",    link: "https://sdgs.un.org/es/goals/goal10", img: "/images/odc/10.png" },
        { n: 11, title: "Cidades Sustentáveis",         link: "https://sdgs.un.org/es/goals/goal11", img: "/images/odc/11.png" },
        { n: 12, title: "Consumo Responsável",          link: "https://sdgs.un.org/es/goals/goal12", img: "/images/odc/12.png" },
        { n: 13, title: "Ação Climática",               link: "https://sdgs.un.org/es/goals/goal13", img: "/images/odc/13.png" },
        { n: 14, title: "Vida na Água",                 link: "https://sdgs.un.org/es/goals/goal14", img: "/images/odc/14.png" },
        { n: 15, title: "Vida Terrestre",               link: "https://sdgs.un.org/es/goals/goal15", img: "/images/odc/15.png" },
        { n: 16, title: "Paz, Justiça e Instituições",  link: "https://sdgs.un.org/es/goals/goal16", img: "/images/odc/16.png" },
        { n: 17, title: "Parcerias e Meios de Implementação", link: "https://sdgs.un.org/es/goals/goal17", img: "/images/odc/17.png" },
=======
      description: "Nos guiamos pelos Objetivos de Desenvolvimento Sustentável da ONU para construir um mundo mais justo, próspero e sustentável.",
      cards: [
        { n: 1,  title: "Erradicação da Pobreza",       link: "https://sdgs.un.org/es/goals/goal1",  img: "/images/odc/1.png"  },
        { n: 2,  title: "Fome Zero",                    link: "https://sdgs.un.org/es/goals/goal2",  img: "/images/odc/2.png"  },
        { n: 3,  title: "Saúde e Bem-Estar",            link: "https://sdgs.un.org/es/goals/goal3",  img: "/images/odc/3.png"  },
        { n: 4,  title: "Educação de Qualidade",        link: "https://sdgs.un.org/es/goals/goal4",  img: "/images/odc/4.png"  },
        { n: 5,  title: "Igualdade de Gênero",          link: "https://sdgs.un.org/es/goals/goal5",  img: "/images/odc/5.png"  },
        { n: 6,  title: "Água Limpa",                   link: "https://sdgs.un.org/es/goals/goal6",  img: "/images/odc/6.png"  },
        { n: 7,  title: "Energia Acessível",             link: "https://sdgs.un.org/es/goals/goal7",  img: "/images/odc/7.png"  },
        { n: 8,  title: "Trabalho Decente",              link: "https://sdgs.un.org/es/goals/goal8",  img: "/images/odc/8.png"  },
        { n: 9,  title: "Indústria e Inovação",         link: "https://sdgs.un.org/es/goals/goal9",  img: "/images/odc/9.png"  },
        { n: 10, title: "Redução das Desigualdades",     link: "https://sdgs.un.org/es/goals/goal10", img: "/images/odc/10.png" },
        { n: 11, title: "Cidades Sustentáveis",          link: "https://sdgs.un.org/es/goals/goal11", img: "/images/odc/11.png" },
        { n: 12, title: "Produção Responsável",          link: "https://sdgs.un.org/es/goals/goal12", img: "/images/odc/12.png" },
        { n: 13, title: "Ação Climática",                link: "https://sdgs.un.org/es/goals/goal13", img: "/images/odc/13.png" },
        { n: 14, title: "Vida na Água",                  link: "https://sdgs.un.org/es/goals/goal14", img: "/images/odc/14.png" },
        { n: 15, title: "Vida Terrestre",                link: "https://sdgs.un.org/es/goals/goal15", img: "/images/odc/15.png" },
        { n: 16, title: "Paz e Justiça",                 link: "https://sdgs.un.org/es/goals/goal16", img: "/images/odc/16.png" },
        { n: 17, title: "Parcerias para os Objetivos",   link: "https://sdgs.un.org/es/goals/goal17", img: "/images/odc/17.png" },
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    vision: {
      title:        "NOSSO IMPACTO",
      title_orange: "POSITIVO",
      subtitle:     "Transformamos a indústria",
      pilars: [
        {
          label: "PILAR 01",
          title: "PRODUTOS DA TERRA",
          desc:  "Desenvolvimento de materiais inovadores e ecológicos para embalagens flexíveis que respeitam o meio ambiente e reduzem a pegada de carbono.",
          img:   "/images/impacto/products.webp"
        },
        {
          label: "PILAR 02",
          title: "PRÁTICAS DA TERRA",
          desc:  "Manufatura limpa e economia circular em todos os nossos processos produtivos, fechando ciclos e eliminando desperdícios.",
          img:   "/images/impacto/practices.webp"
        },
        {
          label: "PILAR 03",
          title: "TERRA SOCIAL",
<<<<<<< HEAD
          desc:  "Compromisso integral com clientes, funcionários e comunidades, gerando impacto social positivo e oportunidades reais.",
=======
          desc:  "Compromisso integral com clientes, colaboradores e comunidades, gerando impacto social positivo e oportunidades reais.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          img:   "/images/impacto/social.webp"
        }
      ]
    },

    oceanos: {
      hero_title:           "Comprometidos com um futuro",
      hero_title_highlight: "mais limpo para nossos oceanos",
<<<<<<< HEAD
      hero_video:           "/videos/waves.mp4",
      intro: "No Grupo Ortiz, acreditamos em um mundo onde os oceanos voltem a brilhar. Ao apoiar iniciativas globais como The Ocean Cleanup e o Tom Ford Plastic Innovation Prize powered by Lonely Whale, trabalhamos para reduzir o plástico em nossos mares. Cada compra que você faz conosco é um passo em direção a um planeta mais limpo e um futuro sustentável para todos. Juntos salvamos os oceanos!",
      features: [
        { title: "Apoiamos a limpeza global",            desc: "Colaborando com iniciativas como The Ocean Cleanup."                          },
        { title: "Promovemos a inovação sustentável",    desc: "Por meio de programas como o Tom Ford Plastic Innovation Prize."              },
        { title: "Incentivamos produtos responsáveis",   desc: "que reduzem o impacto ambiental nos oceanos."                                 },
        { title: "Inspiramos ação coletiva",             desc: "convidando clientes e parceiros a fazer parte da mudança."                    }
=======
      intro: "No Grupo Ortiz, acreditamos em um mundo onde os oceanos voltem a brilhar. Ao apoiar iniciativas globais como The Ocean Cleanup e o Tom Ford Plastic Innovation Prize powered by Lonely Whale, trabalhamos para reduzir o plástico em nossos mares. Cada compra que você faz conosco é um passo em direção a um planeta mais limpo e um futuro sustentável para todos. Juntos salvamos os oceanos!",
      features: [
        { title: "Apoiamos a limpeza global",           desc: "Colaborando com iniciativas como The Ocean Cleanup." },
        { title: "Promovemos a inovação sustentável",   desc: "Através de programas como o Tom Ford Plastic Innovation Prize." },
        { title: "Fomentamos produtos responsáveis",    desc: "que reduzem o impacto ambiental nos oceanos." },
        { title: "Inspiramos ação coletiva",            desc: "convidando clientes e parceiros a fazer parte da mudança." }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ],
      partners: [
        {
          title:  "Inovação Tom Ford",
<<<<<<< HEAD
          desc:   "Esta iniciativa global busca revolucionar a indústria do plástico ao premiar e promover soluções inovadoras que substituam os plásticos descartáveis. Seu foco está em alternativas sustentáveis e escaláveis que reduzam o impacto ambiental, protejam os oceanos e fomentem uma mudança em direção a materiais mais responsáveis para o planeta.",
=======
          desc:   "Esta iniciativa global busca revolucionar a indústria do plástico ao premiar e promover soluções inovadoras que substituam os plásticos descartáveis. Seu foco está em alternativas sustentáveis e escaláveis que reduzam o impacto ambiental, protejam os oceanos e fomentem uma mudança para materiais mais responsáveis para o planeta.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          btn:    "SAIBA MAIS",
          link:   "https://unwrapthefuture.org/",
          video:  "/videos/impacto/oceancleanup.mp4",
          poster: "/images/impacto/cultura-calidad.jpg"
        },
        {
          title:  "Limpeza do oceano",
<<<<<<< HEAD
          desc:   "Dedicada a limpar os oceanos do mundo, esta organização desenvolve tecnologia avançada para eliminar plásticos acumulados nos mares e prevenir sua chegada por meio da intervenção nos rios, principais fontes de contaminação. Sua missão é restaurar a saúde dos ecossistemas marinhos, protegendo a biodiversidade e garantindo um futuro limpo para as próximas gerações.",
=======
          desc:   "Dedicada a limpar os oceanos do mundo, esta organização desenvolve tecnologia avançada para eliminar plásticos acumulados nos mares e prevenir sua chegada mediante a intervenção nos rios, principais fontes de contaminação. Sua missão é restaurar a saúde dos ecossistemas marinhos, protegendo a biodiversidade e assegurando um futuro limpo para as próximas gerações.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          btn:    "SAIBA MAIS",
          link:   "https://theoceancleanup.com/",
          video:  "/videos/impacto/tomford.mp4",
          poster: "/images/impacto/tomford.webp"
        }
      ]
    },

    stats: {
      recycled: "Toneladas Recicladas",
      female:   "% Quadro Feminino",
      families: "Famílias Beneficiadas"
    },

    timeline: {
      title:    "INICIATIVAS QUE TRANSFORMAM",
      subtitle: "Impacto positivo duradouro",
      items: [
        {
          num: "01", title: "LAR DE ESPERANÇA",
<<<<<<< HEAD
          desc:       "Apoio ao Lar de Crianças em Tacámbaro, Michoacán. Cada criança merece um lar cheio de amor.",
          desc_short: "Apoio ao Lar de Crianças em Tacámbaro, Michoacán.",
          img:        "/images/impacto/hogar.mp4",
          isVideo:    true,
          poster:     "/images/impacto/hogar.mp4"
        },
        {
          num: "02", title: "CESTA BÁSICA GO",
=======
          desc:       "Apoio a Lar de Crianças em Tacámbaro, Michoacán. Cada criança merece um lar cheio de amor.",
          desc_short: "Apoio a Lar de Crianças em Tacámbaro, Michoacán.",
          img:        "/images/impacto/hogar.mp4",
          isVideo:    true,
          poster:     "/images/impacto/hogar.webp"
        },
        {
          num: "02", title: "CESTA GO",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          desc:       "Unidos pela comunidade. Entrega de cestas básicas com amor.",
          desc_short: "Entrega de cestas básicas com amor à comunidade.",
          img:        "/images/impacto/despensas.webp",
          isVideo:    false
        },
        {
          num: "03", title: "PEGADA ZERO",
<<<<<<< HEAD
          desc:       "Política de zero desperdício. Transformando resíduos em oportunidades.",
          desc_short: "Política de zero desperdício. Transformando resíduos.",
=======
          desc:       "Política de zero desperdícios. Transformando resíduos em oportunidades.",
          desc_short: "Política de zero desperdícios. Transformando resíduos.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          img:        "/images/impacto/composta.webp",
          isVideo:    false
        },
        {
          num: "04", title: "COMPOSTO VIVO",
          desc:       "Fabricação de produtos compostáveis. Inovação que respeita a natureza.",
          desc_short: "Produtos compostáveis. Inovação sustentável.",
          img:        "/images/impacto/GO.webp",
          isVideo:    false
        },
        {
          num: "05", title: "BRILHA GO",
<<<<<<< HEAD
          desc:       "Presentes por desempenho para a equipe GO. Reconhecendo o esforço.",
          desc_short: "Reconhecimento à equipe GO por seu desempenho.",
=======
          desc:       "Presentes por desempenho à equipe GO. Reconhecendo o esforço.",
          desc_short: "Reconhecimento à equipe GO pelo seu desempenho.",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
          img:        "/images/impacto/woman.webp",
          isVideo:    false
        },
        {
          num: "06", title: "MÃOS QUE LIDERAM",
          desc:       "Quadro 84% feminino. Empoderando mulheres líderes.",
          desc_short: "56,82% quadro feminino. Empoderando líderes.",
          img:        "/images/impacto/bio.webp",
          isVideo:    false
        }
      ]
    },

    cta: {
      title:        "Juntos",
      title_orange: "Transformamos",
      desc:         "Somos o parceiro estratégico que sua empresa precisa para crescer com tecnologia, experiência e resultados.",
<<<<<<< HEAD
      contact:      "Fale Conosco",
=======
      contact:      "Entre em Contato",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      products:     "Ver Produtos"
    }
  },

  // =================================================
<<<<<<< HEAD
  // PÁGINA: HOME (Index)
  // =================================================
  home: {
    meta_title: "Grupo Ortiz | Fabricante de Polímeros e Embalagens no México",
    meta_description: "Mais de 65 anos fabricando stretch film, sacos, cordas, rafia, redes e embalagens flexíveis. Líder em polímeros plásticos no México e na América Latina.",
=======
  // PÁGINA: HOME (Início)
  // =================================================
  home: {
    meta_title: "Início | Grupo Ortiz",

>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    hero: {
      eyebrow:      "Desde 1959",
      title_top:    "SOMOS O PRINCIPAL",
      title_bot:    "FABRICANTE DA AMÉRICA LATINA",
<<<<<<< HEAD
      video: "home_zv3jjz",
=======
      video:        "background.mp4",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      subtitle:     "Mais de 65 anos fabricando soluções de alta engenharia para indústrias nos cinco continentes.",
      btn_products: "Nossos Produtos",
      btn_about:    "Saiba Mais",
      stats: [
        { number: 65,   label: "Anos de Experiência" },
        { number: 3000, prefix: "+", label: "Colaboradores" },
<<<<<<< HEAD
        { number: 5,    prefix: "",  label: "Continentes"   }
=======
        { number: 5,    prefix: "", label: "Continentes" }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    divisiones: {
      tag:       "Nossas Divisões",
      title:     "áreas de",
      title_em:  "especialização",
      link_text: "Ver produtos",
      items: [
<<<<<<< HEAD
        { title: "Saco de Rede",      tag: "Divisão 01", description: "Sacos de malha de rafia de polipropileno em tecido plano e circular. Design ventilado ideal para frutas, verduras e produtos agrícolas.",                    img: "/images/divisiones/arpilla.webp",           color: "#2d8a4e", slug: "arpillas",           soon: false },
        { title: "Corda",             tag: "Divisão 02", description: "Cordas de polipropileno de alta tenacidade para usos agrícolas, industriais e marinhos. Grande resistência às intempéries e filtro UV incorporado.",          img: "/images/divisiones/cuerdas.webp",           color: "#1a5f8a", slug: "cuerdas",            soon: false },
        { title: "Rafia",             tag: "Divisão 03", description: "Rafia de polipropileno de alto rendimento. Grande leveza, alta resistência à ruptura e versatilidade para agricultura, avicultura e horticultura.",          img: "/images/divisiones/rafia.webp",             color: "#8a6d2d", slug: "rafias",             soon: false },
        { title: "Embalagem Flexível",tag: "Divisão 04", description: "Filmes de alta barreira e laminação especializada. Proteção ideal para alimentos e produtos industriais com tecnologia de vanguarda.",                       img: "/images/divisiones/bolsa.webp",             color: "#0d7377", slug: "empaques-flexibles", soon: false },
        { title: "Saco",              tag: "Divisão 05", description: "Sacos de rafia de qualidade superior. Solução de embalagem robusta para alimentos, produtos químicos, fertilizantes e produtos a granel.",                   img: "/images/divisiones/sacos.webp",             color: "#3a7d44", slug: "sacos",              soon: false },
        { title: "Stretch film",      tag: "Divisão 06", description: "Filme extensível de alta clareza óptica. Garante a integridade da carga com eficiência em custos. Inclui opção biodegradável.",                             img: "/images/divisiones/film-estirable.webp",    color: "#2c5f8a", slug: "stretch-film",       soon: false },
        { title: "Cantoneira",        tag: "Divisão 07", description: "Cantoneiras de papelão kraft para proteção de bordas durante o armazenamento e transporte. Distribuição uniforme de pressão e máxima estabilidade de carga.", img: "/images/divisiones/esquineros.webp",        color: "#7b3fa0", slug: "esquineros",         soon: false },
        { title: "Descartável",       tag: "Divisão 10", description: "Produtos descartáveis de polipropileno para uso industrial, alimentar e hospitalar. Soluções higiênicas, econômicas e de alta resistência.",               img: "/images/divisiones/desechables.webp",       color: "#e05500", slug: "desechables",        soon: true  }
=======
        {
          title: "Saco de Malha",   tag: "Divisão 01",
          description: "Sacos de malha de ráfia de polipropileno em tecido plano e circular. Design ventilado ideal para frutas, verduras e produtos agrícolas.",
          img: "/images/divisiones/arpilla.webp",           color: "#2d8a4e",  slug: "arpillas",           soon: false
        },
        {
          title: "Corda",           tag: "Divisão 02",
          description: "Cordas de polipropileno de alta tenacidade para usos agrícolas, industriais e marítimos. Grande resistência às intempéries e filtro UV incorporado.",
          img: "/images/divisiones/cuerdas.webp",           color: "#1a5f8a",  slug: "cuerdas",            soon: false
        },
        {
          title: "Ráfia",           tag: "Divisão 03",
          description: "Ráfia de polipropileno de alto desempenho. Grande leveza, alta resistência à ruptura e versatilidade para agricultura, avicultura e horticultura.",
          img: "/images/divisiones/rafia.webp",             color: "#8a6d2d",  slug: "rafias",             soon: false
        },
        {
          title: "Embalagem Flexível", tag: "Divisão 04",
          description: "Filmes de alta barreira e laminação especializada. Proteção ideal para alimentos e produtos industriais com tecnologia de vanguarda.",
          img: "/images/divisiones/bolsa.webp",             color: "#0d7377",  slug: "empaques-flexibles", soon: false
        },
        {
          title: "Saco",            tag: "Divisão 05",
          description: "Sacos de ráfia de qualidade superior. Solução de embalagem robusta para alimentos, produtos químicos, fertilizantes e produtos a granel.",
          img: "/images/divisiones/sacos.webp",             color: "#3a7d44",  slug: "sacos",              soon: false
        },
        {
          title: "Stretch Film",    tag: "Divisão 06",
          description: "Filme extensível de alta claridade óptica. Garante a integridade da carga com eficiência em custos. Inclui opção biodegradável.",
          img: "/images/divisiones/film-estirable.webp",    color: "#2c5f8a",  slug: "stretch-film",       soon: false
        },
        {
          title: "Cantoneira",      tag: "Divisão 07",
          description: "Cantoneiras de papelão kraft para proteção de bordas durante o armazenamento e transporte. Distribuição uniforme de pressão e máxima estabilidade de carga.",
          img: "/images/divisiones/esquineros.webp",        color: "#7b3fa0",  slug: "esquineros",         soon: false
        },
        {
          title: "Descartável",     tag: "Divisão 10",
          description: "Produtos descartáveis de polipropileno para uso industrial, alimentício e hospitalar. Soluções higiênicas, econômicas e de alta resistência.",
          img: "/images/divisiones/desechables.webp",       color: "#e05500",  slug: "desechables",        soon: true
        }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    porque: {
      tag:           "Por que nos escolher",
      title:         "Mais de 65 anos",
      title_em:      "de liderança",
<<<<<<< HEAD
      body:          "Somos referência na indústria de polímeros plásticos no México e na América Latina, com processos certificados e capacidade de resposta global.",
      btn:           "Nossa História",
      badge1_label:  "Unidades de Negócio",
      badge1_number: 13,
      badge2_label:  "Divisões",
      badge2_number: 6,
      img:           "/images/home/planta-produccion.webp",
      features: [
        { title: "Qualidade Certificada",  description: "Produtos que atendem aos mais altos padrões internacionais de manufatura."           },
        { title: "Inovação Constante",     description: "Investimento permanente em P&D para manter a liderança tecnológica do setor."        },
        { title: "Alcance Global",         description: "Presença ativa em 5 continentes com uma rede de distribuição eficiente."            }
=======
      body:          "Somos referência na indústria de polímeros plásticos no México e América Latina, com processos certificados e capacidade de resposta global.",
      btn:           "Nossa História",
      badge1_label:  "Unidades de Negócio",
      badge1_number: 10,
      badge2_label:  "Divisões",
      badge2_number: 6,
      img:           "/images/planta-produccion.webp",
      features: [
        { title: "Qualidade Certificada",  description: "Produtos que cumprem os mais altos padrões internacionais de manufatura." },
        { title: "Inovação Constante",     description: "Investimento permanente em P&D para manter a liderança tecnológica do setor." },
        { title: "Alcance Global",         description: "Presença ativa em 5 continentes com uma rede de distribuição eficiente." }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    certs: {
      tag:      "Qualidade Garantida",
      title:    "Nossas",
      title_em: "Certificações",
      items: [
<<<<<<< HEAD
        { code: "Kosher Pareve",     name: "KMD México",     img: "/images/certificaciones/KOSHER.jpeg"   },
        { code: "FSSC 22000",        name: "LRQA Certified", img: "/images/certificaciones/LRQA.png"      },
        { code: "AIB International", name: "Since 1919",     img: "/images/certificaciones/AIB.png"       },
        { code: "ISO 9001",          name: "Bureau Veritas", img: "/images/certificaciones/CERTIFIED.png" }
=======
        { code: "Kosher Pareve", name: "KMD México",     img: "/images/certificaciones/KOSHER.jpeg"   },
        { code: "FSSC 22000",    name: "LRQA Certified", img: "/images/certificaciones/LRQA.png"      },
        { code: "AIB International", name: "Since 1919", img: "/images/certificaciones/AIB.png"       },
        { code: "ISO 9001",      name: "Bureau Veritas", img: "/images/certificaciones/CERTIFIED.png" }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      ]
    },

    compromiso: {
      card1: {
<<<<<<< HEAD
        eyebrow: "Nossa Abordagem",
=======
        eyebrow: "Nosso Foco",
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        title:   "Inovação",
        text:    "Investimos em P&D para oferecer produtos que superem as expectativas do mercado global com tecnologia de vanguarda."
      },
      card2: {
        eyebrow: "Nosso Compromisso",
        title:   "Sustentabilidade",
<<<<<<< HEAD
        text:    "Processos responsáveis com o meio ambiente, programas ativos de reciclagem e redução da pegada de carbono em toda a cadeia."
=======
        text:    "Processos responsáveis com o meio ambiente, programas ativos de reciclagem e redução de pegada de carbono em toda a cadeia."
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      }
    },

    global: {
      tag:      "Presença Global",
      title:    "Exportamos para o",
      title_em: "mundo",
      desc:     "Nossos produtos chegam a clientes em mais de 30 países, consolidando nossa posição como líderes em polímeros plásticos.",
<<<<<<< HEAD
      video: "camion_n1nitn",
      stats: [
        { number: 65,   label: "Anos"        },
        { number: 30,   prefix: "+", label: "Países"      },
        { number: 3000, prefix: "+", label: "Pessoas"     },
=======
      video:    "/camion.mp4",
      stats: [
        { number: 65,   label: "Anos"        },
        { number: 30,   prefix: "+", label: "Países"     },
        { number: 3000, prefix: "+", label: "Pessoas"    },
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        { number: 5,    prefix: "",  label: "Continentes" }
      ]
    },

    cta: {
      tag:      "Pronto para começar?",
      title:    "Vamos trabalhar",
      title_em: "juntos",
      sub:      "Descubra como nossas soluções podem transformar sua operação",
<<<<<<< HEAD
      btn:      "Fale Conosco"
=======
      btn:      "Entre em Contato"
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    }
  }

};