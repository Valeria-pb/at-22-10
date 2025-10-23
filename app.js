const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs"); // file system

app.get("/produtos", (req, res) => {
    try {
        const data = fs.readFileSync("./produtos.json", "utf-8");
        let produtos = JSON.parse(data); // Transforma o objeto json para js

        // Pega os parâmetros da URL
        const { nomeProduto, precoMaior, precoMenor } = req.query;

        // 1. Filtro de NOME (pode ser combinado com preço)
        if (nomeProduto) {
            produtos = produtos.filter(produto =>
                produto.nome.toLowerCase().includes(nomeProduto.toLowerCase())
            );
        }

        // 2. Lógica de PREÇO (agora excludente)
        // Converte os preços para números (float)
        const pMenor = parseFloat(precoMenor);
        const pMaior = parseFloat(precoMaior);

        // REQUISITO 4: Busca por FAIXA (Mínimo E Máximo)
        // Verifica se ambos os valores são números válidos
        if (!isNaN(pMenor) && !isNaN(pMaior)) {
            console.log(`Filtrando por FAIXA: >= ${pMenor} && <= ${pMaior}`);
            produtos = produtos.filter(
                produto => produto.preco >= pMenor && produto.preco <= pMaior
            );
        }
        // REQUISITO 2: Busca por PREÇO MENOR
        // Verifica se APENAS o precoMenor é um número válido
        else if (!isNaN(pMenor)) {
            console.log(`Filtrando por MENOR QUE: <= ${pMenor}`);
            produtos = produtos.filter(produto => produto.preco <= pMenor);
        }
        // REQUISITO 3: Busca por PREÇO MAIOR
        // Verifica se APENAS o precoMaior é um número válido
        else if (!isNaN(pMaior)) {
            console.log(`Filtrando por MAIOR QUE: >= ${pMaior}`);
            produtos = produtos.filter(produto => produto.preco >= pMaior);
        }

        res.status(200).json(produtos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ erro: "erro interno no servidor ao processar os produtos" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}.`);
});