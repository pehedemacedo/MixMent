/**
 * Catálogo de produtos: lê a planilha Excel, normaliza os dados e disponibiliza a lista global para as páginas da loja.
 * Este arquivo mantém a implementação original; os comentários servem apenas como documentação.
 */

/*
 * Catálogo oficial carregado de data/produtos.xlsx.
 * Para atualizar o site: edite a aba "Produtos" no Excel e publique/substitua
 * esse mesmo arquivo no servidor. O navegador lê a planilha a cada carregamento.
 * Colunas: id, categoria, nome, preco, imagem, alt, parcelas.
 */
(() => {
    const ARQUIVO_CATALOGO = new URL('../data/produtos.xlsx', document.currentScript.src);
    const normalizar = (linha) => ({
        id: String(linha.id ?? '').trim(),
        categoria: String(linha.categoria ?? '').trim().toLowerCase(),
        nome: String(linha.nome ?? '').trim(),
        preco: Number(linha.preco ?? 0),
        imagem: String(linha.imagem ?? '').trim(),
        alt: String(linha.alt ?? linha.nome ?? '').trim(),
        parcelas: String(linha.parcelas ?? '').trim()
    });

    window.MIXMENT_PRODUTOS = [];
    window.MIXMENT_CATALOGO_PRONTO = (async () => {
        try {
            if (!window.XLSX) throw new Error('Biblioteca de leitura do Excel não carregada.');
            const resposta = await fetch(ARQUIVO_CATALOGO, { cache: 'no-store' });
            if (!resposta.ok) throw new Error(`Não foi possível carregar produtos.xlsx (${resposta.status}).`);
            const bytes = await resposta.arrayBuffer();
            const workbook = XLSX.read(bytes, { type: 'array' });
            const planilha = workbook.Sheets['Produtos'];
            if (!planilha) throw new Error('A aba "Produtos" não foi encontrada na planilha.');
            const linhas = XLSX.utils.sheet_to_json(planilha, { defval: '' });
            window.MIXMENT_PRODUTOS = linhas.map(normalizar).filter(p => p.id && p.nome && p.categoria && Number.isFinite(p.preco));
            console.info(`Catálogo MixMent carregado: ${window.MIXMENT_PRODUTOS.length} produto(s).`);
        } catch (erro) {
            console.error('Erro ao carregar o catálogo Excel:', erro);
            window.MIXMENT_ERRO_CATALOGO = erro.message;
        }
        return window.MIXMENT_PRODUTOS;
    })();
})();
