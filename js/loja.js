/**
 * Lógica da loja: carrinho persistido no navegador, renderização do catálogo e consulta demonstrativa de rastreamento.
 * Este arquivo mantém a implementação original; os comentários servem apenas como documentação.
 */

/* Camada compartilhada da loja: catálogo, carrinho e rastreamento demonstrativo. */
(() => {
    const STORAGE_KEY = 'mixment-carrinho-v1';
    const dinheiro = valor => Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const escapar = valor => String(valor ?? '').replace(/[&<>"']/g, caractere => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[caractere]));
    const lerCarrinho = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } };
    let carrinho = lerCarrinho();

    const quantidadeTotal = () => carrinho.reduce((soma, produto) => soma + produto.quantidade, 0);
    const valorTotal = () => carrinho.reduce((soma, produto) => soma + produto.preco * produto.quantidade, 0);
    const salvar = () => { localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho)); atualizarCarrinho(); };

    function atualizarCarrinho() {
        document.querySelectorAll('[data-contador-carrinho]').forEach(el => el.textContent = quantidadeTotal());
        const lista = document.querySelector('[data-carrinho-itens]');
        const total = document.querySelector('[data-carrinho-total]');
        const quantidade = document.querySelector('[data-carrinho-quantidade]');
        if (!lista) return;
        if (!carrinho.length) {
            lista.innerHTML = '<div class="mm-cart-empty"><i class="bi bi-bag"></i><strong>Sua sacola está vazia</strong><span>Adicione produtos para vê-los aqui.</span></div>';
        } else {
            lista.innerHTML = `<div class="mm-cart-columns"><span>PRODUTO</span><span>PREÇO</span><span>QUANTIDADE</span><span>TOTAL</span><span></span></div>` + carrinho.map(produto => `
                <article class="mm-cart-row">
                    <div class="mm-cart-product">
                        <div class="mm-cart-thumb">${produto.imagem ? `<img src="../${escapar(produto.imagem)}" alt="${escapar(produto.alt || produto.nome)}">` : '<i class="bi bi-image"></i>'}</div>
                        <div class="mm-cart-description"><strong>${escapar(produto.nome)}</strong><small>Cód.: ${escapar(produto.id)}</small></div>
                    </div>
                    <div class="mm-cart-price" data-label="Preço">${dinheiro(produto.preco)}</div>
                    <div class="mm-cart-quantity" data-label="Quantidade">
                        <button type="button" data-alterar-qtd="-1" data-produto="${escapar(produto.id)}" aria-label="Diminuir quantidade">−</button>
                        <span>${produto.quantidade}</span>
                        <button type="button" data-alterar-qtd="1" data-produto="${escapar(produto.id)}" aria-label="Aumentar quantidade">+</button>
                    </div>
                    <strong class="mm-cart-subtotal" data-label="Subtotal">${dinheiro(produto.preco * produto.quantidade)}</strong>
                    <button class="mm-cart-remove" type="button" data-remover-item="${escapar(produto.id)}" aria-label="Remover ${escapar(produto.nome)}" title="Remover">×</button>
                </article>`).join('');
        }
        if (total) total.textContent = dinheiro(valorTotal());
        if (quantidade) quantidade.textContent = `${quantidadeTotal()} ${quantidadeTotal() === 1 ? 'item' : 'itens'}`;
    }

    function montarSidebar() {
        if (document.querySelector('.mm-cart-sidebar')) return;
        document.body.insertAdjacentHTML('beforeend', `
            <div class="mm-cart-overlay" data-fechar-carrinho></div>
            <aside class="mm-cart-sidebar" aria-label="Carrinho de compras" aria-hidden="true" role="dialog" aria-modal="true">
                <header class="mm-cart-head"><div><h2>Minha sacola</h2><span data-carrinho-quantidade>0 itens</span></div><button class="mm-cart-close" type="button" data-fechar-carrinho aria-label="Fechar carrinho">×</button></header>
                <div class="mm-cart-items" data-carrinho-itens></div>
                <footer class="mm-cart-foot"><div class="mm-cart-total"><span>Total do pedido</span><strong data-carrinho-total>R$ 0,00</strong></div><small>Frete e condições de entrega serão calculados na finalização.</small></footer>
            </aside>`);
    }
    function abrir() { montarSidebar(); const overlay = document.querySelector('.mm-cart-overlay'); const sidebar = document.querySelector('.mm-cart-sidebar'); overlay.classList.add('aberto'); sidebar.classList.add('aberto'); sidebar.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; atualizarCarrinho(); sidebar.querySelector('[data-fechar-carrinho]').focus(); }
    function fechar() { const sidebar = document.querySelector('.mm-cart-sidebar'); if (!sidebar) return; document.querySelector('.mm-cart-overlay').classList.remove('aberto'); sidebar.classList.remove('aberto'); sidebar.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
    function adicionar(produto, quantidade = 1) { const existente = carrinho.find(item => item.id === produto.id); if (existente) existente.quantidade += quantidade; else carrinho.push({ ...produto, quantidade }); salvar(); abrir(); }

    async function renderizarProdutos() {
        if (window.MIXMENT_CATALOGO_PRONTO) await window.MIXMENT_CATALOGO_PRONTO;
        document.querySelectorAll('[data-lista-produtos]').forEach(lista => {
            const categoria = lista.dataset.categoria;
            const produtos = (window.MIXMENT_PRODUTOS || []).filter(produto => produto.categoria === categoria);
            if (!produtos.length) { lista.innerHTML = `<p class="mm-product-empty">${window.MIXMENT_ERRO_CATALOGO ? 'Não foi possível carregar o catálogo. Tente novamente mais tarde.' : 'Ainda não há produtos cadastrados nesta categoria.'}</p>`; return; }
            lista.innerHTML = produtos.map(produto => `
                <article class="produto" data-produto-id="${escapar(produto.id)}">
                    ${produto.imagem ? `<img class="mm-product-image" src="../${escapar(produto.imagem)}" alt="${escapar(produto.alt || produto.nome)}">` : ''}
                    <div class="ladin"><p class="fake_botao">Novidade</p><p class="fake_botao_2">Destaque</p></div>
                    <p class="nome_produto">${escapar(produto.nome)}</p><p class="estrelas">☆ ☆ ☆ ☆ ☆</p>
                    <h2>${dinheiro(produto.preco)}</h2><p>${escapar(produto.parcelas)}</p>
                    <div class="qnt"><div class="quantidade"><select aria-label="Quantidade de ${escapar(produto.nome)}" name="quantidade"><option value="1">1</option>${[2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">${n}</option>`).join('')}</select></div><button class="button-19" type="button" data-comprar="${escapar(produto.id)}">Comprar</button></div>
                </article>`).join('');
        });
    }

    document.addEventListener('click', evento => {
        const abrirBotao = evento.target.closest('[data-abrir-carrinho], .mm-cart');
        if (abrirBotao) { evento.preventDefault(); abrir(); return; }
        if (evento.target.closest('[data-fechar-carrinho]')) { fechar(); return; }
        const comprar = evento.target.closest('[data-comprar]');
        if (comprar) { const produto = (window.MIXMENT_PRODUTOS || []).find(item => item.id === comprar.dataset.comprar); if (!produto) return; const card = comprar.closest('[data-produto-id]'); const qtd = Math.max(1, parseInt(card.querySelector('select[name="quantidade"]')?.value, 10) || 1); adicionar(produto, qtd); return; }
        const alterar = evento.target.closest('[data-alterar-qtd]');
        if (alterar) { const produto = carrinho.find(item => item.id === alterar.dataset.produto); if (!produto) return; produto.quantidade += Number(alterar.dataset.alterarQtd); if (produto.quantidade <= 0) carrinho = carrinho.filter(item => item.id !== produto.id); salvar(); return; }
        const remover = evento.target.closest('[data-remover-item]');
        if (remover) { carrinho = carrinho.filter(item => item.id !== remover.dataset.removerItem); salvar(); }
    });
    document.addEventListener('keydown', evento => { if (evento.key === 'Escape') fechar(); });
    window.addEventListener('storage', evento => { if (evento.key === STORAGE_KEY) { carrinho = lerCarrinho(); atualizarCarrinho(); } });

    // Mock isolado: substituir somente esta camada por uma chamada à API de pedidos.
    const PEDIDOS_MOCK = { 'MM-1001': { email: 'cliente@exemplo.com', status: 'Em transporte', historico: [['Pedido recebido','02/12/2026 08:00','Pedido confirmado.'],['Em preparação','02/12/2026 10:30','Separação dos produtos.'],['Em transporte','02/12/2026 14:00','Pedido enviado para entrega.']] } };
    async function consultarPedido(numero, identificador) { const pedido = PEDIDOS_MOCK[numero.toUpperCase()]; if (!pedido) return null; if (identificador && identificador.includes('@') && pedido.email.toLowerCase() !== identificador.toLowerCase()) return null; return pedido; }
    document.addEventListener('submit', async evento => {
        if (evento.target.id !== 'form-rastreio') return;
        evento.preventDefault(); const saida = document.querySelector('#resultado-rastreio'); saida.textContent = 'Consultando pedido...';
        try { const numero = document.querySelector('#numero-pedido').value.trim(); const identificador = document.querySelector('#identificador-pedido').value.trim(); const pedido = await consultarPedido(numero, identificador); if (!pedido) { saida.innerHTML = '<div class="alert alert-warning">Pedido não encontrado. Confira os dados informados e tente novamente.</div>'; return; } saida.innerHTML = `<h2 class="h4">Status: ${escapar(pedido.status)}</h2><ol class="list-group list-group-numbered mt-3">${pedido.historico.map(etapa => `<li class="list-group-item"><strong>${escapar(etapa[0])}</strong><div>${escapar(etapa[1])}</div><small>${escapar(etapa[2])}</small></li>`).join('')}</ol>`; }
        catch { saida.innerHTML = '<div class="alert alert-danger">Não foi possível consultar agora. Verifique sua conexão e tente novamente.</div>'; }
    });

    document.addEventListener('DOMContentLoaded', async () => { montarSidebar(); await renderizarProdutos(); atualizarCarrinho(); });
    document.addEventListener('mixment:componentes-carregados', atualizarCarrinho);
})();
