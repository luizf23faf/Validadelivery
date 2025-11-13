// ==================== ValidaDelivery v3.0 - JavaScript Final Unificado ====================
// Criado com as melhores partes de ambos os arquivos + melhorias extras

// ==================== 📦 DADOS DOS PRODUTOS ====================
const produtos = [
    {
        nome: "Pizza de Calabresa",
        preco: 20.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Deliciosa pizza artesanal com calabresa e queijo derretido.",
        validade: "10/12/2025",
        rating: 4.8,
        imagem: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        badge: "Popular"
    },
    {
        nome: "Hambúrguer Artesanal",
        preco: 10.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Carne suculenta, queijo cheddar e molho especial.",
        validade: "08/12/2025",
        rating: 4.9,
        imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        badge: "Novo"
    },
    {
        nome: "Combo Especial de Pão de Queijo",
        preco: 12.00,
        quantidade: 12,
        categoria: "lanches",
        descricao: "Um prato típico mineiro, muito suculento. Perfeito para compartilhar!",
        validade: "15/11/2025",
        rating: 5.0,
        imagem: "https://amopaocaseiro.com.br/wp-content/uploads/2022/08/yt-069_pao-de-queijo_receita.jpg",
        badge: "-30%",
        promo: true
    },
    
    {
        nome: "Salada Caesar",
        preco: 10.00,
        quantidade: 1,
        categoria: "saudavel",
        descricao: "Alface romana, croutons, parmesão e molho caesar cremoso.",
        validade: "07/12/2025",
        rating: 4.5,
        imagem: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        badge: "🌱 Eco"
    },
    {
        nome: "Batatas Fritas",
        preco: 12.99,
        quantidade: 20,
        categoria: "lanches",
        descricao: " Uma poçao de 20 batatas crocantes com sal e ervas especiais.",
        validade: "11/11/2025",
        rating: 4.6,
        imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop"
    },
    {
        nome: "Bolo de Chocolate",
        preco: 16.00,
        quantidade: 1,
        categoria: "doces",
        descricao: "Bolo caseiro fofinho com cobertura cremosa de chocolate.",
        validade: "19/11/2025",
        rating: 4.9,
        imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop"
    },
    {
        nome: "Brigadeiro de Chocolate",
        preco: 6.00,
        quantidade: 3,
        categoria: "doces",
        descricao: "Brigadeiro cremoso de chocolate.",
        validade: "17/11/2025",
        rating: 4.9,
        imagem: "https://www.mavalerio.com.br/wp-content/uploads/2019/04/Brigadeiro.png"
    },
    {
        nome: "Jujubas Coloridas",
        preco: 11.00,
        quantidade: 30,
        categoria: "doces",
        descricao: "Combo de jujubas coloridas e saborosas.",
        validade: "16/11/2025",
        rating: 4.3,
        imagem: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=300&fit=crop",
        badge: "-20%",
        promo: true
    },
    {
        nome: " Batatas Especial",
        preco: 25.90,
        quantidade: 12,
        categoria: "congelados",
        descricao: "Soco de batatas congeladas .",
        validade: "15/11/2025",
        rating: 4.8,
        imagem: "https://th.bing.com/th/id/OIP.vfZplviOrTYhsDedr29vggHaEl?w=302&h=187&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
    },
    {
        nome: "Macarrão Vegano",
        preco: 15.00,
        quantidade: 12,
        categoria: "saudavel",
        descricao: "Não importa se você come ou não carne e alimentos de origem animal: esse macarrão vegano é divino! Além de fácil de fazer, os ingredientes são super simples.",
        validade: "17/11/2025",
        rating: 4.5,
        imagem: "https://bing.com/th?id=OSK.4ed28491b1c7df08fd7a131e13e12ec5",
        badge: "🌱 Eco"
    },
    {
        nome: "Lasanha à Bolonhesa",
        preco: 28.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Lasanha tradicional com molho bolonhesa caseiro, queijo derretido e massa fresca. Perfeita para um almoço especial!",
        validade: "14/11/2025",
        rating: 4.9,
        imagem: "https://th.bing.com/th/id/OIP.6w5x6E9pA-n_DrONEo6tKAHaFg?w=245&h=182&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
        badge: "Chef's Choice"
    },
    {
        nome: "Suco Natural Detox",
        preco: 8.50,
        quantidade: 1,
        categoria: "bebidas",
        descricao: "Suco refrescante de frutas naturais com ingredientes detox. Couve, gengibre, limão e maçã verde.",
        validade: "06/12/2025",
        rating: 4.7,
        imagem: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
        badge: "🌱 Eco"
    },
    {
        nome: "Torta de Limão",
        preco: 22.00,
        quantidade: 1,
        categoria: "doces",
        descricao: "Torta de limão cremosa com base crocante e merengue levemente dourado. Uma sobremesa irresistível!",
        validade: "18/12/2025",
        rating: 4.8,
        imagem: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop"
    },
    {
        nome: "Wrap de Frango Grelhado",
        preco: 16.50,
        quantidade: 1,
        categoria: "saudavel",
        descricao: "Wrap integral recheado com frango grelhado, alface, tomate, cenoura e molho especial light.",
        validade: "10/12/2025",
        rating: 4.6,
        imagem: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop"
    },
    {
        nome: "Açaí Completo",
        preco: 18.00,
        quantidade: 1,
        categoria: "doces",
        descricao: "Açaí cremoso acompanhado de granola, banana, morango e leite condensado.",
        validade: "15/11/2025",
        rating: 4.9,
        imagem: "https://th.bing.com/th/id/OIP.Fz2k4z_DtXwuy0DYXY_D7wHaE8?w=253&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
        badge: "-25%",
        promo: true
    },
    {
        nome: "Combo Pizza Family",
        preco: 45.00,
        quantidade: 2,
        categoria: "lanches",
        descricao: "2 pizzas grandes de sua escolha! Calabresa, Mussarela, Portuguesa ou Frango com Catupiry. Ideal para a família!",
        validade: "15/11/2025",
        rating: 5.0,
        imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        badge: "-35%",
        promo: true
    },
    {
        nome: "Pudim de Leite Condensado",
        preco: 12.00,
        quantidade: 1,
        categoria: "doces",
        descricao: "Pudim caseiro feito com leite condensado, ovos e caramelo derretido. Uma delícia tradicional!",
        validade: "22/12/2025",
        rating: 4.7,
        imagem: "https://th.bing.com/th/id/OIP.YVJp3s1YD5LCEg6YjK-wCwHaEk?w=290&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
    },
    {
        nome: "Coxinha de Frango",
        preco: 5.50,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Coxinha crocante recheada com frango desfiado temperado. Um clássico brasileiro irresistível!",
        validade: "11/12/2025",
        rating: 4.8,
        imagem: "https://th.bing.com/th/id/OIP.ABk_Z_045_uvVRdKlRBMyAHaE8?w=274&h=183&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
    },
    {
        nome: "Smoothie de Frutas Vermelhas",
        preco: 14.00,
        quantidade: 1,
        categoria: "bebidas",
        descricao: "Smoothie cremoso com morango, framboesa, mirtilo e açaí. Rico em antioxidantes e super refrescante!",
        validade: "08/12/2025",
        rating: 4.9,
        imagem: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop",
        badge: "🌱 Eco"
    },
    {
        nome: "Pastel de Carne",
        preco: 6.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Pastel frito na hora com recheio de carne moída bem temperada. Crocante por fora, suculento por dentro!",
        validade: "09/12/2025",
        rating: 4.7,
        imagem: "https://th.bing.com/th/id/OIP.xgBiowxtSwbKR0tw7caMyQHaEK?w=316&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
    },
    {
        nome: "Brownie de Chocolate",
        preco: 9.50,
        quantidade: 1,
        categoria: "doces",
        descricao: "Brownie denso e úmido com pedaços de chocolate ao leite. Acompanha calda de chocolate quente!",
        validade: "25/12/2025",
        rating: 5.0,
        imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
        badge: "Popular"
    },
    {
        nome: "Salada Caesar Premium",
        preco: 19.50,
        quantidade: 1,
        categoria: "saudavel",
        descricao: "Salada Caesar com frango grelhado, alface romana crocante, croutons artesanais, parmesão e molho caesar especial.",
        validade: "07/12/2025",
        rating: 4.8,
        imagem: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop"
    },
    {
        nome: "Mega Combo Lanche",
        preco: 32.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Hambúrguer artesanal + Batata frita grande + Refrigerante 500ml. O combo perfeito para matar a fome!",
        validade: "15/11/2025",
        rating: 4.9,
        imagem: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
        badge: "-40%",
        promo: true
    },
    {
        nome: "Trufas Artesanais",
        preco: 4.90,
        quantidade: 6,
        categoria: "doces",
        descricao: "Trufas de chocolate artesanal com recheios variados: ao leite, meio amargo e branco. Sabor e cremosidade em cada mordida!",
        validade: "20/12/2025",
        rating: 5.0,
        imagem:"//th.bing.com/th/id/OIP.G4AIlXVOaQj59o7SjOSFHgHaHa?w=194&h=195&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
        badge: "-30%",
        promo: true
    },
    {
        nome: "Espetinho de Carne",
        preco: 8.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Espetinho de carne bovina grelhado com tempero especial da casa. Acompanha farofa e vinagrete!",
        validade: "11/12/2025",
        rating: 4.6,
        imagem: "https://th.bing.com/th/id/OIP.syPWjbckCgYIY6l8_0uXIQHaE8?w=259&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
    },
    {
        nome: "Tapioca Recheada",
        preco: 11.00,
        quantidade: 1,
        categoria: "lanches",
        descricao: "Tapioca fresquinha com recheio à sua escolha: queijo, coco, banana com canela ou carne seca. Deliciosa!",
        validade: "13/12/2025",
        rating: 4.7,
        imagem: "https://bing.com/th?id=OSK.f6e5200c92e3a515de1c98c740f8ca81"
    },
    {
        nome: "Sorvete Artesanal",
        preco: 15.00,
        quantidade: 1,
        categoria: "doces",
        descricao: "Sorvete artesanal de fabricação própria. Sabores variados: Chocolate Belga, Morango, Pistache e Creme.",
        validade: "30/01/2026",
        rating: 4.9,
        imagem: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
        badge: "Novo"
    }
];

// ==================== 🎟️ CUPONS DISPONÍVEIS ====================
const cuponsDisponiveis = [
    {
        codigo: "BEMVINDO10",
        desconto: 10,
        tipo: "percentual",
        descricao: "10% de desconto para novos clientes",
        minimo: 0
    },
    {
        codigo: "DESCONTO20",
        desconto: 20,
        tipo: "percentual",
        descricao: "20% de desconto em compras",
        minimo: 30
    },
    {
        codigo: "FRETE5",
        desconto: 5,
        tipo: "fixo",
        descricao: "R$ 5,00 de desconto (frete grátis)",
        minimo: 0
    },
    {
        codigo: "ECONOMIZE15",
        desconto: 15,
        tipo: "fixo",
        descricao: "R$ 15,00 de desconto",
        minimo: 50
    },
    {
        codigo: "MEGADESCONTO",
        desconto: 30,
        tipo: "percentual",
        descricao: "30% de desconto (compras acima de R$ 100)",
        minimo: 100
    }
];

// ==================== 🎯 ESTADO DA APLICAÇÃO ====================
let carrinho = [];
let favoritos = [];
let historico = [];
let notificacoes = [
    { id: 1, mensagem: "Bem-vindo ao ValidaDelivery! 🎉", lida: false, data: new Date() },
    { id: 2, mensagem: "Novas promoções disponíveis! 🎁", lida: false, data: new Date() }
];
let cupomAplicado = null;
let filtroAtual = 'todos';
let ordenacaoAtual = 'relevancia';
let termoBusca = '';
const TAXA_ENTREGA = 5.00;
const QUANTIDADE_MAXIMA = 99;

// ==================== 🔧 ELEMENTOS DO DOM ====================
let elements = {};

// ==================== 🚀 INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', () => {
    try {
        cachearElementos();
        carregarDados();
        renderizarProdutos();
        inicializarEventos();
        atualizarContadores();
        aplicarAnimacoesIniciais();

        // Logs melhorados com mais informações
        console.log('%c🌱 ValidaDelivery v3.0 Final', 'color: #6ea56f; font-size: 20px; font-weight: bold;');
        console.log('%c✨ Sistema completo carregado!', 'color: #f28c00; font-size: 14px;');
        console.log('%c📊 Funcionalidades:', 'color: #64b6d0; font-size: 12px; font-weight: bold;');
        console.log('  • Busca de produtos');
        console.log('  • Ordenação (6 opções)');
        console.log('  • Sistema de cupons');
        console.log('  • Persistência de dados');
        console.log('  • Favoritos');
        console.log('  • Histórico de pedidos');
        console.log(`%c📦 ${produtos.length} produtos no catálogo!`, 'color: #4caf50; font-size: 12px; font-weight: bold;');
    } catch (error) {
        console.error('❌ Erro na inicialização:', error);
        mostrarNotificacao('Erro ao carregar o sistema. Por favor, recarregue a página.', 'erro');
    }
});

// [O restante do código continua exatamente igual ao original...]
// ==================== 📍 CACHEAR ELEMENTOS ====================
function cachearElementos() {
    elements = {
        carrinhoFloat: document.getElementById('carrinhoFloat'),
        carrinhoCount: document.getElementById('carrinhoCount'),
        favCount: document.getElementById('favCount'),
        notifCount: document.getElementById('notifCount'),
        modalCarrinho: document.getElementById('modalCarrinho'),
        modalGenerico: document.getElementById('modalGenerico'),
        cartItems: document.getElementById('cartItems'),
        cartSubtotal: document.getElementById('cartSubtotal'),
        cartTotal: document.getElementById('cartTotal'),
        finalizarPedido: document.getElementById('finalizarPedido'),
        notification: document.getElementById('notification'),
        productsGrid: document.getElementById('productsGrid'),
        modalTitle: document.getElementById('modalTitle'),
        modalBody: document.getElementById('modalBody'),
        searchInput: document.getElementById('searchInput'),
        clearSearch: document.getElementById('clearSearch'),
        sortSelect: document.getElementById('sortSelect'),
        cupomInput: document.getElementById('cupomInput'),
        aplicarCupom: document.getElementById('aplicarCupom'),
        cupomAplicado: document.getElementById('cupomAplicado'),
        cupomNome: document.getElementById('cupomNome'),
        removerCupom: document.getElementById('removerCupom'),
        cartDesconto: document.getElementById('cartDesconto'),
        descontoInfo: document.getElementById('descontoInfo')
    };

    const elementosCriticos = ['carrinhoFloat', 'productsGrid', 'notification'];
    elementosCriticos.forEach(el => {
        if (!elements[el]) {
            console.warn(`⚠️ Elemento crítico não encontrado: ${el}`);
        }
    });
}

// [Todo o restante das funções permanece EXATAMENTE igual ao código original que você forneceu]
// Copiando todas as funções do seu código...
// ==================== 🔧 ELEMENTOS DO DOM ====================


// ==================== 🚀 INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', () => {
    try {
        cachearElementos();
        carregarDados();
        renderizarProdutos();
        inicializarEventos();
        atualizarContadores();
        aplicarAnimacoesIniciais();

        // Logs melhorados com mais informações
        console.log('%c🌱 ValidaDelivery v3.0 Final', 'color: #6ea56f; font-size: 20px; font-weight: bold;');
        console.log('%c✨ Sistema completo carregado!', 'color: #f28c00; font-size: 14px;');
        console.log('%c📊 Funcionalidades:', 'color: #64b6d0; font-size: 12px; font-weight: bold;');
        console.log('  • Busca de produtos');
        console.log('  • Ordenação (6 opções)');
        console.log('  • Sistema de cupons');
        console.log('  • Persistência de dados');
        console.log('  • Favoritos');
        console.log('  • Histórico de pedidos');
    } catch (error) {
        console.error('❌ Erro na inicialização:', error);
        mostrarNotificacao('Erro ao carregar o sistema. Por favor, recarregue a página.', 'erro');
    }
});

// ==================== 📍 CACHEAR ELEMENTOS ====================
function cachearElementos() {
    elements = {
        // Elementos principais
        carrinhoFloat: document.getElementById('carrinhoFloat'),
        carrinhoCount: document.getElementById('carrinhoCount'),
        favCount: document.getElementById('favCount'),
        notifCount: document.getElementById('notifCount'),

        // Modais
        modalCarrinho: document.getElementById('modalCarrinho'),
        modalGenerico: document.getElementById('modalGenerico'),

        // Carrinho
        cartItems: document.getElementById('cartItems'),
        cartSubtotal: document.getElementById('cartSubtotal'),
        cartTotal: document.getElementById('cartTotal'),
        finalizarPedido: document.getElementById('finalizarPedido'),

        // Notificações
        notification: document.getElementById('notification'),

        // Produtos
        productsGrid: document.getElementById('productsGrid'),

        // Modal genérico
        modalTitle: document.getElementById('modalTitle'),
        modalBody: document.getElementById('modalBody'),

        // Busca e ordenação
        searchInput: document.getElementById('searchInput'),
        clearSearch: document.getElementById('clearSearch'),
        sortSelect: document.getElementById('sortSelect'),

        // Cupons
        cupomInput: document.getElementById('cupomInput'),
        aplicarCupom: document.getElementById('aplicarCupom'),
        cupomAplicado: document.getElementById('cupomAplicado'),
        cupomNome: document.getElementById('cupomNome'),
        removerCupom: document.getElementById('removerCupom'),
        cartDesconto: document.getElementById('cartDesconto'),
        descontoInfo: document.getElementById('descontoInfo')
    };

    // Validar elementos críticos
    const elementosCriticos = ['carrinhoFloat', 'productsGrid', 'notification'];
    elementosCriticos.forEach(el => {
        if (!elements[el]) {
            console.warn(`⚠️ Elemento crítico não encontrado: ${el}`);
        }
    });
}

// ==================== 💾 PERSISTÊNCIA DE DADOS ====================
function salvarDados() {
    try {
        const dados = {
            carrinho,
            favoritos,
            historico,
            cupomAplicado,
            versao: '3.0'
        };

        localStorage.setItem('validadelivery_dados', JSON.stringify(dados));
        console.log('💾 Dados salvos com sucesso');
    } catch (error) {
        console.error('❌ Erro ao salvar dados:', error);
        mostrarNotificacao('Erro ao salvar dados localmente', 'erro');
    }
}

function carregarDados() {
    try {
        // Tenta carregar dados unificados primeiro
        const dadosSalvos = localStorage.getItem('validadelivery_dados');

        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);

            // Validar e carregar dados
            if (Array.isArray(dados.carrinho)) carrinho = dados.carrinho;
            if (Array.isArray(dados.favoritos)) favoritos = dados.favoritos;
            if (Array.isArray(dados.historico)) historico = dados.historico;
            if (dados.cupomAplicado) cupomAplicado = dados.cupomAplicado;

            console.log('✅ Dados carregados com sucesso');
        } else {
            // Fallback: carregar dados antigos se existirem
            const carrinhoSalvo = localStorage.getItem('carrinho');
            const favoritosSalvos = localStorage.getItem('favoritos');
            const historicoSalvo = localStorage.getItem('historico');
            const cupomSalvo = localStorage.getItem('cupomAplicado');

            if (carrinhoSalvo) carrinho = JSON.parse(carrinhoSalvo);
            if (favoritosSalvos) favoritos = JSON.parse(favoritosSalvos);
            if (historicoSalvo) historico = JSON.parse(historicoSalvo);
            if (cupomSalvo) cupomAplicado = JSON.parse(cupomSalvo);

            // Salvar no novo formato
            if (carrinhoSalvo || favoritosSalvos || historicoSalvo || cupomSalvo) {
                salvarDados();
                console.log('🔄 Dados migrados para novo formato');
            }
        }
    } catch (error) {
        console.error('❌ Erro ao carregar dados:', error);
        // Não mostrar notificação aqui para não atrapalhar o carregamento inicial
    }
}

function limparDados() {
    if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
        localStorage.clear();
        carrinho = [];
        favoritos = [];
        historico = [];
        cupomAplicado = null;

        atualizarCarrinho();
        atualizarContadores();
        renderizarProdutos();

        mostrarNotificacao('Todos os dados foram limpos! 🗑️', 'sucesso');
        console.log('🗑️ Dados limpos');
    }
}

// ==================== 🔍 BUSCA E FILTRO DE PRODUTOS ====================
function obterProdutosFiltrados() {
    let produtosFiltrados = [...produtos];

    // Filtrar por categoria
    if (filtroAtual !== 'todos') {
        produtosFiltrados = produtosFiltrados.filter(p => p.categoria === filtroAtual);
    }

    // Filtrar por busca
    if (termoBusca.trim()) {
        const termo = termoBusca.toLowerCase().trim();
        produtosFiltrados = produtosFiltrados.filter(p => {
            return p.nome.toLowerCase().includes(termo) ||
                p.descricao.toLowerCase().includes(termo) ||
                p.categoria.toLowerCase().includes(termo);
        });
    }

    // Ordenar
    produtosFiltrados = ordenarProdutos(produtosFiltrados);

    return produtosFiltrados;
}

function ordenarProdutos(produtos) {
    const produtosOrdenados = [...produtos];

    switch (ordenacaoAtual) {
        case 'preco-menor':
            return produtosOrdenados.sort((a, b) => a.preco - b.preco);

        case 'preco-maior':
            return produtosOrdenados.sort((a, b) => b.preco - a.preco);

        case 'nome-az':
            return produtosOrdenados.sort((a, b) => a.nome.localeCompare(b.nome));

        case 'nome-za':
            return produtosOrdenados.sort((a, b) => b.nome.localeCompare(a.nome));

        case 'avaliacao':
            return produtosOrdenados.sort((a, b) => b.rating - a.rating);

        case 'relevancia':
        default:
            // Promoções primeiro, depois por rating
            return produtosOrdenados.sort((a, b) => {
                if (a.promo && !b.promo) return -1;
                if (!a.promo && b.promo) return 1;
                return b.rating - a.rating;
            });
    }
}

// ==================== 🎨 RENDERIZAR PRODUTOS ====================
function renderizarProdutos() {
    if (!elements.productsGrid) {
        console.error('❌ Grid de produtos não encontrado');
        return;
    }

    const produtosFiltrados = obterProdutosFiltrados();

    if (produtosFiltrados.length === 0) {
        elements.productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px; opacity: 0.5;"></i>
                <p>Nenhum produto encontrado</p>
                ${termoBusca ? `<p style="font-size: 0.9rem; margin-top: 10px; opacity: 0.7;">Tente buscar por: "${escapeHtml(termoBusca)}"</p>` : ''}
                ${filtroAtual !== 'todos' ? `<button class="btn" onclick="resetarFiltros()" style="margin-top: 15px;">🔄 Limpar Filtros</button>` : ''}
            </div>
        `;
        return;
    }

    elements.productsGrid.innerHTML = produtosFiltrados.map((produto) => {
        const isFavorito = favoritos.includes(produto.nome);
        const produtoIndex = produtos.indexOf(produto);

        return `
            <article class="card" data-index="${produtoIndex}" data-categoria="${produto.categoria}" ${produto.promo ? 'data-promo="true"' : ''} role="listitem">
                ${produto.badge ? `<div class="card-badge ${produto.promo ? 'promo' : ''}">${produto.badge}</div>` : ''}
                <button class="favorite-btn ${isFavorito ? 'favorited' : ''}" 
                        data-produto="${produto.nome}" 
                        aria-label="${isFavorito ? 'Remover dos' : 'Adicionar aos'} favoritos"
                        type="button">
                    ${isFavorito ? '❤️' : '🤍'}
                </button>
                <div class="card-image">
                    <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=Sem+Imagem'">
                </div>
                <div class="card-content">
                    <div class="card-rating">
                        <span class="stars" aria-hidden="true">⭐⭐⭐⭐⭐</span>
                        <span class="rating-number" aria-label="Avaliação ${produto.rating} de 5 estrelas">${produto.rating}</span>
                    </div>
                    <h3>${escapeHtml(produto.nome)}</h3>
                    <p>${escapeHtml(produto.descricao)}</p>
                    <div class="card-footer">
                        <div class="validade">
                            <span aria-hidden="true">📅</span>
                            <span>Val: ${produto.validade}</span>
                        </div>
                        <div class="quantidade">
                            <span>📦 ${produto.quantidade} unidade${produto.quantidade > 1 ? 's' : ''}</span>
                        </div>
                        <div class="preco" aria-label="Preço: ${produto.preco.toFixed(2).replace('.', ',')} reais">R$ ${produto.preco.toFixed(2).replace('.', ',')}</div>
                        <button class="btn btn-add" data-index="${produtoIndex}" type="button" aria-label="Adicionar ${produto.nome} ao carrinho">
                            <span aria-hidden="true">🛒</span>
                            Adicionar
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    aplicarEventListenersProdutos();
    aplicarAnimacoesCards();
}

function resetarFiltros() {
    // Resetar busca
    if (elements.searchInput) {
        elements.searchInput.value = '';
        termoBusca = '';
        if (elements.clearSearch) {
            elements.clearSearch.style.display = 'none';
        }
    }

    // Resetar categoria
    filtroAtual = 'todos';
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
        if (btn.dataset.categoria === 'todos') {
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        }
    });

    // Resetar ordenação
    if (elements.sortSelect) {
        elements.sortSelect.value = 'relevancia';
        ordenacaoAtual = 'relevancia';
    }

    renderizarProdutos();
    mostrarNotificacao('Filtros resetados! 🔄', 'sucesso');
}

// ==================== 🎯 INICIALIZAR EVENTOS ====================
function inicializarEventos() {
    // Busca com debounce melhorado
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', debounce((e) => {
            termoBusca = e.target.value;
            renderizarProdutos();

            // Mostrar/ocultar botão limpar
            if (elements.clearSearch) {
                elements.clearSearch.style.display = termoBusca ? 'flex' : 'none';
            }

            // Análise de busca
            if (termoBusca) {
                console.log(`🔍 Busca: "${termoBusca}" - ${obterProdutosFiltrados().length} resultados`);
            }
        }, 300));

        // Busca ao pressionar Enter
        elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                renderizarProdutos();
            }
        });
    }

    // Limpar busca
    if (elements.clearSearch) {
        elements.clearSearch.addEventListener('click', () => {
            elements.searchInput.value = '';
            termoBusca = '';
            elements.clearSearch.style.display = 'none';
            renderizarProdutos();
            elements.searchInput.focus();
            mostrarNotificacao('Busca limpa! 🔍', 'sucesso');
        });
    }

    // Ordenação
    if (elements.sortSelect) {
        elements.sortSelect.addEventListener('change', (e) => {
            ordenacaoAtual = e.target.value;
            renderizarProdutos();
            const textoOrdenacao = e.target.options[e.target.selectedIndex].text;
            mostrarNotificacao(`Ordenado por: ${textoOrdenacao} 📊`, 'sucesso');
            console.log(`📊 Ordenação: ${textoOrdenacao}`);
        });
    }

    // Cupons
    if (elements.aplicarCupom) {
        elements.aplicarCupom.addEventListener('click', aplicarCupomDesconto);
    }

    if (elements.cupomInput) {
        elements.cupomInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                aplicarCupomDesconto();
            }
        });

        // Converter para maiúsculas automaticamente
        elements.cupomInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
        });
    }

    if (elements.removerCupom) {
        elements.removerCupom.addEventListener('click', removerCupomDesconto);
    }

    // Categorias
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        btn.addEventListener('click', () => filtrarPorCategoria(btn));
        btn.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                filtrarPorCategoria(btn);
            }
        });
    });

    // Carrinho flutuante
    if (elements.carrinhoFloat) {
        elements.carrinhoFloat.addEventListener('click', () => abrirModal('modalCarrinho'));
    }

    // Fechar modais
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = btn.closest('.modal');
            if (modal) fecharModal(modal.id);
        });
    });

    // Click fora do modal para fechar
    [elements.modalCarrinho, elements.modalGenerico].forEach(modal => {
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) fecharModal(modal.id);
        });
    });

    // Finalizar pedido
    if (elements.finalizarPedido) {
        elements.finalizarPedido.addEventListener('click', finalizarPedido);
    }

    // Sidebar items
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', () => executarAcaoSidebar(item.dataset.action));
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                executarAcaoSidebar(item.dataset.action);
            }
        });
    });

    // ESC para fechar modais
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.show').forEach(modal => {
                fecharModal(modal.id);
            });
        }
    });

    // Efeito parallax no scroll otimizado
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastScroll = window.pageYOffset;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (elements.carrinhoFloat) {
                    if (lastScroll > 100) {
                        elements.carrinhoFloat.style.transform = 'translateY(0) scale(1)';
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Salvar dados antes de sair da página
    window.addEventListener('beforeunload', () => {
        salvarDados();
    });
}

// ==================== 🎯 EVENT LISTENERS DOS PRODUTOS ====================
function aplicarEventListenersProdutos() {
    // Botões de adicionar
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(btn.dataset.index, 10);
            if (!isNaN(index) && index >= 0 && index < produtos.length) {
                adicionarAoCarrinho(index);

                // Animação do botão melhorada
                btn.style.transform = 'scale(0.9)';
                btn.disabled = true;
                setTimeout(() => {
                    btn.style.transform = '';
                    btn.disabled = false;
                }, 200);
            }
        });
    });

    // Botões de favorito
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const nomeProduto = btn.dataset.produto;
            if (nomeProduto) {
                toggleFavorito(nomeProduto);
            }
        });
    });

    // Quick view nos cards
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-add') || e.target.closest('.favorite-btn')) {
                return;
            }
            const index = parseInt(card.dataset.index, 10);
            if (!isNaN(index) && index >= 0 && index < produtos.length) {
                mostrarDetalhes(produtos[index]);
            }
        });

        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const index = parseInt(card.dataset.index, 10);
                if (!isNaN(index) && index >= 0 && index < produtos.length) {
                    mostrarDetalhes(produtos[index]);
                }
            }
        });
    });
}

// ==================== 🔍 FILTRAR POR CATEGORIA ====================
function filtrarPorCategoria(botaoClicado) {
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
    });

    botaoClicado.classList.add('active');
    botaoClicado.setAttribute('aria-pressed', 'true');

    filtroAtual = botaoClicado.dataset.categoria || 'todos';
    renderizarProdutos();

    const nomeCategoria = botaoClicado.textContent.trim();
    mostrarNotificacao(`Mostrando: ${nomeCategoria} 🔍`, 'sucesso');
    console.log(`🎯 Filtro: ${filtroAtual}`);
}

// ==================== 🎟️ SISTEMA DE CUPONS ====================
function aplicarCupomDesconto() {
    if (!elements.cupomInput) return;

    const codigoCupom = elements.cupomInput.value.trim().toUpperCase();

    if (!codigoCupom) {
        mostrarNotificacao('Digite um código de cupom válido! 🎟️', 'erro');
        elements.cupomInput.focus();
        return;
    }

    const cupom = cuponsDisponiveis.find(c => c.codigo === codigoCupom);

    if (!cupom) {
        mostrarNotificacao(`Cupom "${codigoCupom}" inválido! 😞`, 'erro');
        elements.cupomInput.value = '';
        elements.cupomInput.focus();
        console.log(`❌ Cupom inválido: ${codigoCupom}`);
        return;
    }

    const subtotal = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

    if (subtotal < cupom.minimo) {
        mostrarNotificacao(`Valor mínimo de R$ ${cupom.minimo.toFixed(2)} não atingido! Faltam R$ ${(cupom.minimo - subtotal).toFixed(2)} 💰`, 'erro');
        console.log(`❌ Valor mínimo não atingido: R$ ${subtotal.toFixed(2)} < R$ ${cupom.minimo.toFixed(2)}`);
        return;
    }

    cupomAplicado = cupom;
    salvarDados();

    const valorDesconto = calcularDesconto(subtotal);
    mostrarNotificacao(`Cupom "${cupom.codigo}" aplicado! Você economizou R$ ${valorDesconto.toFixed(2)} 🎉`, 'sucesso');
    console.log(`✅ Cupom aplicado: ${cupom.codigo} - Desconto: R$ ${valorDesconto.toFixed(2)}`);

    // Atualizar UI
    elements.cupomInput.value = '';
    if (elements.cupomAplicado) {
        elements.cupomAplicado.style.display = 'flex';
    }
    if (elements.cupomNome) {
        elements.cupomNome.textContent = `${cupom.codigo} (-${cupom.tipo === 'percentual' ? cupom.desconto + '%' : 'R$ ' + cupom.desconto.toFixed(2)})`;
    }

    atualizarCarrinho();
}

function removerCupomDesconto() {
    if (!cupomAplicado) return;

    const cupomRemovido = cupomAplicado.codigo;
    cupomAplicado = null;
    salvarDados();

    if (elements.cupomAplicado) {
        elements.cupomAplicado.style.display = 'none';
    }

    mostrarNotificacao(`Cupom "${cupomRemovido}" removido! 🎟️`, 'sucesso');
    console.log(`🗑️ Cupom removido: ${cupomRemovido}`);
    atualizarCarrinho();
}

function calcularDesconto(subtotal) {
    if (!cupomAplicado || subtotal <= 0) return 0;

    let desconto = 0;

    if (cupomAplicado.tipo === 'percentual') {
        desconto = (subtotal * cupomAplicado.desconto) / 100;
    } else {
        desconto = Math.min(cupomAplicado.desconto, subtotal);
    }

    return Math.max(0, desconto);
}

function mostrarCupons() {
    if (!elements.modalBody) return;

    elements.modalBody.innerHTML = `
        <div class="cupons-disponiveis">
            <p style="color: rgba(255,255,255,0.9); margin-bottom: 20px; line-height: 1.6; text-align: center;">
                💡 Aproveite nossos cupons de desconto! Copie o código e aplique no carrinho.
            </p>
            ${cuponsDisponiveis.map(cupom => `
                <div class="cupom-card">
                    <div class="cupom-header">
                        <span class="cupom-codigo">🎟️ ${cupom.codigo}</span>
                        <button class="btn-copiar-cupom" onclick="copiarCupom('${cupom.codigo}')" type="button">
                            <i class="fas fa-copy"></i> Copiar
                        </button>
                    </div>
                    <p class="cupom-descricao">${cupom.descricao}</p>
                    ${cupom.minimo > 0 ? `<p class="cupom-minimo">💰 Valor mínimo: R$ ${cupom.minimo.toFixed(2)}</p>` : '<p class="cupom-minimo">✅ Sem valor mínimo</p>'}
                </div>
            `).join('')}
            <p style="color: rgba(255,255,255,0.7); margin-top: 20px; text-align: center; font-size: 0.9rem;">
                ℹ️ Os cupons são aplicados automaticamente no momento da finalização do pedido.
            </p>
        </div>
    `;

    elements.modalTitle.innerHTML = '🎟️ Cupons Disponíveis';
    abrirModal('modalGenerico');
    console.log('📋 Modal de cupons aberto');
}

function copiarCupom(codigo) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codigo).then(() => {
            mostrarNotificacao(`Cupom "${codigo}" copiado! 📋`, 'sucesso');
            console.log(`📋 Cupom copiado: ${codigo}`);
        }).catch(() => {
            // Fallback
            copiarCupomFallback(codigo);
        });
    } else {
        copiarCupomFallback(codigo);
    }
}

function copiarCupomFallback(codigo) {
    const textarea = document.createElement('textarea');
    textarea.value = codigo;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    try {
        document.execCommand('copy');
        mostrarNotificacao(`Cupom "${codigo}" copiado! 📋`, 'sucesso');
        console.log(`📋 Cupom copiado (fallback): ${codigo}`);
    } catch (error) {
        mostrarNotificacao('Erro ao copiar cupom. Copie manualmente! ❌', 'erro');
        console.error('❌ Erro ao copiar:', error);
    } finally {
        document.body.removeChild(textarea);
    }
}

// ==================== ❤️ FAVORITOS ====================
function toggleFavorito(nomeProduto) {
    if (!nomeProduto) return;

    const index = favoritos.indexOf(nomeProduto);

    if (index > -1) {
        favoritos.splice(index, 1);
        mostrarNotificacao(`${nomeProduto} removido dos favoritos 💔`, 'sucesso');
        console.log(`💔 Removido dos favoritos: ${nomeProduto}`);
    } else {
        favoritos.push(nomeProduto);
        mostrarNotificacao(`${nomeProduto} adicionado aos favoritos ❤️`, 'sucesso');
        console.log(`❤️ Adicionado aos favoritos: ${nomeProduto}`);
    }

    salvarDados();
    renderizarProdutos();
    atualizarContadores();
}

function mostrarFavoritos() {
    if (!elements.modalBody) return;

    const produtosFavoritos = produtos.filter(p => favoritos.includes(p.nome));

    if (produtosFavoritos.length === 0) {
        elements.modalBody.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❤️</div>
                <p>Você ainda não tem favoritos.<br>Clique no coração dos produtos para adicionar!</p>
                <button class="btn" onclick="fecharModal('modalGenerico')" style="margin-top: 20px;">
                    🛍️ Ver Produtos
                </button>
            </div>
        `;
    } else {
        elements.modalBody.innerHTML = `
            <div class="item-list">
                ${produtosFavoritos.map(p => {
            const produtoIndex = produtos.indexOf(p);
            return `
                        <div class="item-card">
                            <div style="display: flex; justify-content: space-between; align-items: start; gap: 15px;">
                                <div style="flex: 1;">
                                    <h4>${escapeHtml(p.nome)}</h4>
                                    <p>${escapeHtml(p.descricao)}</p>
                                    <div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                                        <span style="color: var(--gold); font-size: 0.9rem;">⭐ ${p.rating}</span>
                                        <span style="color: var(--gold); font-weight: bold; font-size: 1.2rem;">
                                            R$ ${p.preco.toFixed(2).replace('.', ',')}
                                        </span>
                                    </div>
                                </div>
                                <button onclick="toggleFavorito('${escapeHtml(p.nome)}'); mostrarFavoritos();" 
                                        style="background: none; border: none; font-size: 1.5rem; cursor: pointer; transition: transform 0.2s;"
                                        onmouseover="this.style.transform='scale(1.2)'"
                                        onmouseout="this.style.transform='scale(1)'"
                                        aria-label="Remover dos favoritos"
                                        type="button">
                                    ❤️
                                </button>
                            </div>
                            <button class="btn" onclick="adicionarAoCarrinho(${produtoIndex})" 
                                    style="margin-top: 10px; width: 100%;"
                                    type="button">
                                🛒 Adicionar ao Carrinho
                            </button>
                        </div>
                    `;
        }).join('')}
            </div>
        `;
    }

    elements.modalTitle.innerHTML = `❤️ Meus Favoritos (${produtosFavoritos.length})`;
    abrirModal('modalGenerico');
    console.log(`❤️ Modal de favoritos aberto: ${produtosFavoritos.length} itens`);
}

// ==================== 🛒 CARRINHO ====================
function adicionarAoCarrinho(index) {
    if (index < 0 || index >= produtos.length) {
        console.error('❌ Índice de produto inválido:', index);
        mostrarNotificacao('Erro ao adicionar produto!', 'erro');
        return;
    }

    const produto = produtos[index];
    const itemExistente = carrinho.find(item => item.nome === produto.nome);

    if (itemExistente) {
        if (itemExistente.quantidade >= QUANTIDADE_MAXIMA) {
            mostrarNotificacao(`Quantidade máxima atingida (${QUANTIDADE_MAXIMA})! 📦`, 'erro');
            return;
        }
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        });
    }

    salvarDados();
    atualizarCarrinho();
    atualizarContadores();
    mostrarNotificacao(`${produto.nome} adicionado ao carrinho! 🛒`, 'sucesso');
    console.log(`🛒 Adicionado ao carrinho: ${produto.nome}`);
}

function removerDoCarrinho(index) {
    if (index < 0 || index >= carrinho.length) {
        console.error('❌ Índice de carrinho inválido:', index);
        return;
    }

    const item = carrinho[index];
    carrinho.splice(index, 1);
    salvarDados();
    atualizarCarrinho();
    atualizarContadores();
    mostrarNotificacao(`${item.nome} removido do carrinho! 🗑️`, 'sucesso');
    console.log(`🗑️ Removido do carrinho: ${item.nome}`);
}

function atualizarQuantidade(index, delta) {
    if (index < 0 || index >= carrinho.length) {
        console.error('❌ Índice de carrinho inválido:', index);
        return;
    }

    const novaQtd = carrinho[index].quantidade + delta;

    if (novaQtd > QUANTIDADE_MAXIMA) {
        mostrarNotificacao(`Quantidade máxima: ${QUANTIDADE_MAXIMA} unidades! 📦`, 'erro');
        return;
    }

    if (novaQtd <= 0) {
        removerDoCarrinho(index);
    } else {
        carrinho[index].quantidade = novaQtd;
        salvarDados();
        atualizarCarrinho();
        console.log(`📦 Quantidade atualizada: ${carrinho[index].nome} = ${novaQtd}`);
    }
}

function atualizarCarrinho() {
    if (!elements.cartItems) return;

    if (carrinho.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🛒</div>
                <p>Seu carrinho está vazio 😢<br>Adicione alguns produtos deliciosos!</p>
                <button class="btn" onclick="fecharModal('modalCarrinho')" style="margin-top: 20px;">
                    🛍️ Ver Produtos
                </button>
            </div>
        `;

        if (elements.cartSubtotal) elements.cartSubtotal.textContent = 'R$ 0,00';

        if (elements.descontoInfo) {
            elements.descontoInfo.style.display = 'none';
        }

        if (elements.cartTotal) {
            const totalSpan = elements.cartTotal.querySelector('span:last-child');
            if (totalSpan) totalSpan.textContent = `R$ ${TAXA_ENTREGA.toFixed(2).replace('.', ',')}`;
        }

        // Remover cupom se carrinho vazio
        if (cupomAplicado) {
            removerCupomDesconto();
        }

        return;
    }

    let subtotal = 0;

    elements.cartItems.innerHTML = carrinho.map((item, index) => {
        const totalItem = item.preco * item.quantidade;
        subtotal += totalItem;

        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${escapeHtml(item.nome)}</h4>
                    <p>R$ ${item.preco.toFixed(2).replace('.', ',')} × ${item.quantidade}</p>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="atualizarQuantidade(${index}, -1)" aria-label="Diminuir quantidade" type="button">−</button>
                        <span style="font-weight: bold; min-width: 35px; text-align: center;" aria-label="${item.quantidade} unidades">${item.quantidade}</span>
                        <button class="qty-btn" onclick="atualizarQuantidade(${index}, 1)" aria-label="Aumentar quantidade" type="button">+</button>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
                    <div style="font-size: 1.3rem; font-weight: bold; color: #6ea56f;">
                        R$ ${totalItem.toFixed(2).replace('.', ',')}
                    </div>
                    <button class="remove-item" onclick="removerDoCarrinho(${index})" type="button" aria-label="Remover ${escapeHtml(item.nome)} do carrinho">
                        🗑️ Remover
                    </button>
                </div>
            </div>
        `;
    }).join('');

    const desconto = calcularDesconto(subtotal);
    const subtotalComDesconto = subtotal - desconto;
    const total = subtotalComDesconto + TAXA_ENTREGA;

    if (elements.cartSubtotal) {
        elements.cartSubtotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    }

    // Mostrar desconto se houver cupom
    if (cupomAplicado && desconto > 0) {
        if (elements.descontoInfo) {
            elements.descontoInfo.style.display = 'flex';
        }
        if (elements.cartDesconto) {
            elements.cartDesconto.textContent = `- R$ ${desconto.toFixed(2).replace('.', ',')}`;
        }
        if (elements.cupomAplicado) {
            elements.cupomAplicado.style.display = 'flex';
        }
        if (elements.cupomNome) {
            const textoDesconto = cupomAplicado.tipo === 'percentual'
                ? `${cupomAplicado.desconto}%`
                : `R$ ${cupomAplicado.desconto.toFixed(2)}`;
            elements.cupomNome.textContent = `${cupomAplicado.codigo} (-${textoDesconto})`;
        }
    } else {
        if (elements.descontoInfo) {
            elements.descontoInfo.style.display = 'none';
        }
        if (elements.cupomAplicado) {
            elements.cupomAplicado.style.display = 'none';
        }
    }

    if (elements.cartTotal) {
        const totalSpan = elements.cartTotal.querySelector('span:last-child');
        if (totalSpan) totalSpan.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    console.log(`💰 Carrinho atualizado - Subtotal: R$ ${subtotal.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)} | Total: R$ ${total.toFixed(2)}`);
}

// ==================== ✅ FINALIZAR PEDIDO ====================
function finalizarPedido() {
    if (carrinho.length === 0) {
        mostrarNotificacao('Adicione itens ao carrinho primeiro! 🛒', 'erro');
        return;
    }

    const btn = elements.finalizarPedido;
    if (!btn) return;

    const textoOriginal = btn.innerHTML;
    btn.innerHTML = '<span>⏳ Processando...</span>';
    btn.disabled = true;
    btn.style.transform = 'scale(0.95)';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        const subtotal = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
        const desconto = calcularDesconto(subtotal);
        const total = subtotal - desconto + TAXA_ENTREGA;

        // Adicionar ao histórico
        const pedido = {
            id: Date.now(),
            data: new Date().toLocaleString('pt-BR'),
            itens: [...carrinho],
            subtotal: subtotal,
            desconto: desconto,
            cupom: cupomAplicado ? cupomAplicado.codigo : null,
            taxaEntrega: TAXA_ENTREGA,
            total: total
        };

        historico.unshift(pedido);

        // Limitar histórico a 50 pedidos
        if (historico.length > 50) {
            historico = historico.slice(0, 50);
        }

        // Adicionar notificação
        notificacoes.unshift({
            id: Date.now(),
            mensagem: `Pedido #${pedido.id} realizado! Total: R$ ${total.toFixed(2).replace('.', ',')} ${cupomAplicado ? '(com desconto)' : ''} 🎉`,
            lida: false,
            data: new Date()
        });

        mostrarNotificacao(`Pedido realizado com sucesso! Total: R$ ${total.toFixed(2).replace('.', ',')} 🎉`, 'sucesso');
        console.log(`✅ Pedido finalizado - ID: ${pedido.id} | Total: R$ ${total.toFixed(2)}`);

        // Limpar
        carrinho = [];
        cupomAplicado = null;
        salvarDados();
        atualizarCarrinho();
        atualizarContadores();

        btn.innerHTML = textoOriginal;
        btn.disabled = false;
        btn.style.transform = '';
        btn.style.opacity = '';

        setTimeout(() => fecharModal('modalCarrinho'), 1500);
    }, 2000);
}

// ==================== 📜 HISTÓRICO ====================
function mostrarHistorico() {
    if (!elements.modalBody) return;

    if (historico.length === 0) {
        elements.modalBody.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📜</div>
                <p>Você ainda não fez nenhum pedido.<br>Faça seu primeiro pedido agora!</p>
                <button class="btn" onclick="fecharModal('modalGenerico')" style="margin-top: 20px;">
                    🛍️ Ver Produtos
                </button>
            </div>
        `;
    } else {
        elements.modalBody.innerHTML = `
            <div class="item-list">
                ${historico.map((pedido, i) => `
                    <div class="history-item">
                        <div class="history-header">
                            <span class="history-date">📅 ${escapeHtml(pedido.data)}</span>
                            <span class="history-total">R$ ${pedido.total.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <div class="history-items">
                            <strong>📦 Itens (${pedido.itens.length}):</strong><br>
                            ${pedido.itens.map(item => `• ${item.quantidade}x ${escapeHtml(item.nome)} - R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}`).join('<br>')}
                        </div>
                        ${pedido.desconto > 0 ? `
                            <div style="margin-top: 10px; padding: 8px; background: rgba(76, 175, 80, 0.2); border-radius: 8px; color: #4caf50; font-weight: 600;">
                                🎟️ Desconto aplicado: -R$ ${pedido.desconto.toFixed(2).replace('.', ',')} 
                                ${pedido.cupom ? `(${pedido.cupom})` : ''}
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
            ${historico.length > 5 ? `
                <p style="text-align: center; margin-top: 20px; color: rgba(255,255,255,0.7); font-size: 0.9rem;">
                    📊 Mostrando ${Math.min(historico.length, 50)} pedidos mais recentes
                </p>
            ` : ''}
        `;
    }

    elements.modalTitle.innerHTML = `📜 Histórico de Pedidos (${historico.length})`;
    abrirModal('modalGenerico');
    console.log(`📜 Modal de histórico aberto: ${historico.length} pedidos`);
}

// ==================== 🔔 NOTIFICAÇÕES ====================
function mostrarNotificacoes() {
    if (!elements.modalBody) return;

    if (notificacoes.length === 0) {
        elements.modalBody.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔔</div>
                <p>Nenhuma notificação no momento</p>
            </div>
        `;
    } else {
        elements.modalBody.innerHTML = `
            <div class="item-list">
                ${notificacoes.map((notif, i) => `
                    <div class="item-card" style="${notif.lida ? 'opacity: 0.6;' : ''}">
                        <div style="display: flex; justify-content: space-between; align-items: start; gap: 15px;">
                            <div style="flex: 1;">
                                <h4>${notif.lida ? '✓' : '🔔'} ${notif.lida ? 'Lida' : 'Nova Notificação'}</h4>
                                <p>${escapeHtml(notif.mensagem)}</p>
                                <p style="font-size: 0.8rem; margin-top: 5px; opacity: 0.7;">
                                    📅 ${notif.data.toLocaleString('pt-BR')}
                                </p>
                            </div>
                            ${!notif.lida ? `
                                <button onclick="marcarComoLida(${i}); mostrarNotificacoes();" 
                                        style="background: var(--primary); color: white; border: none; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-size: 0.85rem; white-space: nowrap;"
                                        type="button"
                                        aria-label="Marcar como lida">
                                    ✓ Marcar como lida
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    const naoLidas = notificacoes.filter(n => !n.lida).length;
    elements.modalTitle.innerHTML = `🔔 Notificações ${naoLidas > 0 ? `(${naoLidas} não lidas)` : ''}`;
    abrirModal('modalGenerico');
    console.log(`🔔 Modal de notificações aberto: ${notificacoes.length} total, ${naoLidas} não lidas`);
}

function marcarComoLida(index) {
    if (index >= 0 && index < notificacoes.length) {
        notificacoes[index].lida = true;
        atualizarContadores();
        console.log(`✓ Notificação marcada como lida: ${index}`);
    }
}

// ==================== 🎁 PROMOÇÕES ====================
function mostrarPromocoes() {
    if (!elements.modalBody) return;

    const promocoes = produtos.filter(p => p.promo);

    if (promocoes.length === 0) {
        elements.modalBody.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎁</div>
                <p>Nenhuma promoção disponível no momento</p>
                <p style="margin-top: 10px; font-size: 0.9rem; opacity: 0.8;">Em breve teremos novidades!</p>
            </div>
        `;
    } else {
        elements.modalBody.innerHTML = `
            <div class="item-list">
                ${promocoes.map(p => {
            const produtoIndex = produtos.indexOf(p);
            const economia = p.badge.includes('%') ? p.badge : 'Promoção';
            return `
                        <div class="item-card">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                                <h4>${escapeHtml(p.nome)}</h4>
                                <span style="background: #ff0844; color: white; padding: 4px 10px; border-radius: 12px; font-size: 0.85rem; font-weight: 700;">
                                    ${economia}
                                </span>
                            </div>
                            <p>${escapeHtml(p.descricao)}</p>
                            <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 15px;">
                                <div>
                                    <span style="color: var(--gold); font-size: 0.9rem;">⭐ ${p.rating}</span>
                                    <span style="color: var(--gold); font-weight: bold; font-size: 1.3rem; margin-left: 10px;">
                                        R$ ${p.preco.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                                <button class="btn" onclick="adicionarAoCarrinho(${produtoIndex}); fecharModal('modalGenerico')" 
                                        type="button">
                                    🛒 Adicionar
                                </button>
                            </div>
                        </div>
                    `;
        }).join('')}
            </div>
            <p style="text-align: center; margin-top: 20px; color: rgba(255,255,255,0.7); font-size: 0.9rem;">
                🔥 Aproveite! Promoções por tempo limitado
            </p>
        `;
    }

    elements.modalTitle.innerHTML = `🎁 Promoções Especiais (${promocoes.length})`;
    abrirModal('modalGenerico');
    console.log(`🎁 Modal de promoções aberto: ${promocoes.length} itens`);
}

// ==================== 📋 DETALHES DO PRODUTO ====================
function mostrarDetalhes(produto) {
    if (!produto) return;

    const produtoIndex = produtos.indexOf(produto);
    const isFavorito = favoritos.includes(produto.nome);

    const detalhesHTML = `
        <div style="text-align: center; padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                <h3 style="color: #f28c00; font-size: 1.8rem; flex: 1; text-align: left;">${escapeHtml(produto.nome)}</h3>
                <button onclick="toggleFavorito('${escapeHtml(produto.nome)}'); location.reload();" 
                        style="background: none; border: none; font-size: 2rem; cursor: pointer; transition: transform 0.2s;"
                        onmouseover="this.style.transform='scale(1.2)'"
                        onmouseout="this.style.transform='scale(1)'"
                        aria-label="${isFavorito ? 'Remover dos' : 'Adicionar aos'} favoritos"
                        type="button">
                    ${isFavorito ? '❤️' : '🤍'}
                </button>
            </div>
            <div style="margin-bottom: 15px; display: flex; align-items: center; justify-content: center; gap: 10px;">
                <span style="color: #ffd700; font-size: 1.2rem;" aria-hidden="true">⭐⭐⭐⭐⭐</span>
                <span style="font-weight: bold; font-size: 1.1rem;">${produto.rating}</span>
            </div>
            ${produto.badge ? `
                <div style="display: inline-block; background: ${produto.promo ? '#ff0844' : '#f28c00'}; color: white; padding: 6px 14px; border-radius: 15px; font-size: 0.9rem; font-weight: 700; margin-bottom: 15px;">
                    ${produto.badge}
                </div>
            ` : ''}
            <p style="color: #666; margin-bottom: 20px; line-height: 1.8; text-align: left;">${escapeHtml(produto.descricao)}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f8f9fa; border-radius: 12px; margin-bottom: 20px;">
                <span style="color: #666;">📅 Validade:</span>
                <span style="font-weight: 600;">${produto.validade}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: #f8f9fa; border-radius: 12px; margin-bottom: 20px;">
                <span style="color: #666;">📦 Quantidade:</span>
                <span style="font-weight: 600;">${produto.quantidade} unidade${produto.quantidade > 1 ? 's' : ''}</span>
            </div>
            <div style="font-size: 2.2rem; color: #6ea56f; font-weight: bold; margin: 20px 0;">
                R$ ${produto.preco.toFixed(2).replace('.', ',')}
            </div>
            <button onclick="fecharModal('modalDetalhes'); adicionarAoCarrinho(${produtoIndex})" 
                    style="background: linear-gradient(135deg, #6ea56f 0%, #5a8f5b 100%); color: white; border: none; padding: 16px 30px; border-radius: 12px; font-size: 1.1rem; font-weight: bold; cursor: pointer; width: 100%; margin-top: 10px; transition: all 0.3s;"
                    onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(110,165,111,0.4)'"
                    onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'"
                    type="button">
                <span style="font-size: 1.3rem;">🛒</span> Adicionar ao Carrinho
            </button>
        </div>
    `;

    let modalDetalhes = document.getElementById('modalDetalhes');
    if (!modalDetalhes) {
        modalDetalhes = document.createElement('div');
        modalDetalhes.id = 'modalDetalhes';
        modalDetalhes.className = 'modal';
        modalDetalhes.setAttribute('role', 'dialog');
        modalDetalhes.setAttribute('aria-modal', 'true');
        modalDetalhes.setAttribute('aria-labelledby', 'modalDetalhesTitle');
        document.body.appendChild(modalDetalhes);
    }

    modalDetalhes.innerHTML = `
        <div class="modal-content" style="max-width: 550px;">
            <div class="modal-header">
                <h2 id="modalDetalhesTitle">📋 Detalhes do Produto</h2>
                <button class="close-modal" onclick="fecharModal('modalDetalhes')" type="button" aria-label="Fechar">✕</button>
            </div>
            ${detalhesHTML}
        </div>
    `;

    abrirModal('modalDetalhes');
    console.log(`📋 Detalhes abertos: ${produto.nome}`);
}

// ==================== 🎭 MODAIS ====================
function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.error(`❌ Modal não encontrado: ${modalId}`);
        return;
    }

    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalId === 'modalCarrinho') {
        atualizarCarrinho();
    }

    // Foco no primeiro elemento focável
    setTimeout(() => {
        const firstFocusable = modal.querySelector('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }, 100);

    console.log(`✅ Modal aberto: ${modalId}`);
}

function fecharModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.error(`❌ Modal não encontrado: ${modalId}`);
        return;
    }

    modal.classList.add('hide');
    modal.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
        modal.classList.remove('show', 'hide');
        document.body.style.overflow = '';

        // Remover modal temporário se for de detalhes
        if (modalId === 'modalDetalhes') {
            modal.remove();
        }
    }, 300);

    console.log(`✅ Modal fechado: ${modalId}`);
}

// ==================== 📊 AÇÕES DA SIDEBAR ====================
function executarAcaoSidebar(action) {
    const acoes = {
        'promocoes': mostrarPromocoes,
        'favoritos': mostrarFavoritos,
        'historico': mostrarHistorico,
        'cupons': mostrarCupons,
        'notificacoes': mostrarNotificacoes
    };

    if (acoes[action]) {
        acoes[action]();
        console.log(`🎯 Ação sidebar: ${action}`);
    } else {
        mostrarNotificacao(`Abrindo ${action}... 🚀`, 'sucesso');
        console.warn(`⚠️ Ação sidebar não encontrada: ${action}`);
    }
}

// ==================== 🔢 CONTADORES ====================
function atualizarContadores() {
    // Carrinho
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    if (elements.carrinhoCount) {
        elements.carrinhoCount.textContent = totalItens > 99 ? '99+' : totalItens;
        elements.carrinhoCount.style.display = totalItens > 0 ? 'flex' : 'none';
    }

    // Favoritos
    if (elements.favCount) {
        elements.favCount.textContent = favoritos.length > 99 ? '99+' : favoritos.length;
        elements.favCount.style.display = favoritos.length > 0 ? 'flex' : 'none';
    }

    // Notificações
    if (elements.notifCount) {
        const naoLidas = notificacoes.filter(n => !n.lida).length;
        elements.notifCount.textContent = naoLidas > 99 ? '99+' : naoLidas;
        elements.notifCount.style.display = naoLidas > 0 ? 'flex' : 'none';
    }
}

// ==================== 🔔 NOTIFICAÇÃO TOAST ====================
function mostrarNotificacao(mensagem, tipo = 'sucesso') {
    if (!elements.notification) {
        console.warn('⚠️ Elemento de notificação não encontrado');
        return;
    }

    elements.notification.textContent = mensagem;
    elements.notification.className = 'notification show';

    // Cores por tipo
    const cores = {
        'erro': 'linear-gradient(135deg, #ff4444 0%, #cc0000 100%)',
        'sucesso': 'linear-gradient(135deg, #6ea56f 0%, #5a8f5b 100%)',
        'aviso': 'linear-gradient(135deg, #ff9f24 0%, #f28c00 100%)',
        'info': 'linear-gradient(135deg, #64b6d0 0%, #4a9db5 100%)'
    };

    elements.notification.style.background = cores[tipo] || cores['sucesso'];

    setTimeout(() => {
        elements.notification.classList.remove('show');
    }, 3000);

    console.log(`📢 Notificação [${tipo}]: ${mensagem}`);
}

// ==================== 🎬 ANIMAÇÕES ====================
function aplicarAnimacoesIniciais() {
    // Aplicar ao carregar completamente
    window.addEventListener('load', () => {
        aplicarAnimacoesCards();
    });
}

function aplicarAnimacoesCards() {
    const cards = document.querySelectorAll('.card');
    if (cards.length === 0) return;

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// ==================== 🛡️ UTILIDADES ====================
function escapeHtml(text) {
    if (!text) return '';

    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
        '/': '&#x2F;'
    };

    return String(text).replace(/[&<>"'/]/g, m => map[m]);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ==================== 🎉 MENSAGEM DE BOAS-VINDAS ====================
setTimeout(() => {
    mostrarNotificacao('Bem-vindo ao ValidaDelivery! Explore nossos produtos 🎉', 'sucesso');
}, 1000);

// ==================== 🐛 TRATAMENTO DE ERROS GLOBAL ====================
window.addEventListener('error', (event) => {
    console.error('❌ Erro global:', event.error);
    // Não mostrar notificação para não incomodar o usuário
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('❌ Promise rejeitada:', event.reason);
    // Não mostrar notificação para não incomodar o usuário
});

// ==================== 📊 ESTATÍSTICAS E DEBUG ====================
function mostrarEstatisticas() {
    const stats = {
        'Total de Produtos': produtos.length,
        'Produtos em Promoção': produtos.filter(p => p.promo).length,
        'Itens no Carrinho': carrinho.length,
        'Quantidade Total no Carrinho': carrinho.reduce((acc, item) => acc + item.quantidade, 0),
        'Favoritos': favoritos.length,
        'Pedidos no Histórico': historico.length,
        'Notificações': notificacoes.length,
        'Notificações Não Lidas': notificacoes.filter(n => !n.lida).length,
        'Cupons Disponíveis': cuponsDisponiveis.length,
        'Cupom Aplicado': cupomAplicado ? cupomAplicado.codigo : 'Nenhum',
        'Filtro Atual': filtroAtual,
        'Ordenação Atual': ordenacaoAtual,
        'Termo de Busca': termoBusca || 'Nenhum'
    };

    console.table(stats);
    return stats;
}

// Expor função para debug (use no console: mostrarEstatisticas())
window.mostrarEstatisticas = mostrarEstatisticas;
window.limparDados = limparDados;

// ==================== FIM DO ARQUIVO ====================
console.log('%c✅ JavaScript carregado com sucesso!', 'color: #4caf50; font-size: 14px; font-weight: bold;');