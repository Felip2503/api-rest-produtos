const express = require('express');
const fs = require('fs');
const app = express();
const ARQUIVO = 'dados.js';

app.use(express.json()); // permite ler o corpo (body) em JSON

// Lê os itens do arquivo e retorna um array
function lerProdutos() {
  return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
}

// Salva o array de volta no arquivo
function salvarProdutos(produtos) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(produtos, null, 2));
}

// GET /produtos lista todos
app.get('/produtos', (req, res) => {
  res.json(lerProdutos());
});

//Get by id
app.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    const produtos = lerProdutos()

    const produto = produtos.find(p => p.id === id)

    if(!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado'})
    }

    res.json(produto)
});

// POST
app.post('/produtos', (req, res) => {
  const produtos = lerProdutos();
  const novoProduto = { id: Date.now(), ...req.body };
  produtos.push(novoProduto);
  salvarProdutos(produtos);
  res.status(201).json(novoProduto);
});

//PUT:id
app.put('/:id', (req, res) => {
  const id = Number(req.params.id)
  const { nome, preco, estoque } = req.body

  const produtos = lerProdutos()

  const index = produtos.findIndex(p => p.id === id)

  if (index === -1) {
    return res.status(404).json({ erro: 'Produto não encontrado' })
  }

  produtos[index] = {
    ...produtos[index],
    nome,
    preco,
    estoque
  }

  salvarProdutos(produtos)

  res.json(produtos[index])
});

//Delete
app.delete('/:id', (req, res) => {
  const id = Number(req.params.id)

  const produtos = lerProdutos()

  const novoArray = produtos.filter(p => p.id !== id)

  if (novoArray.length === produtos.length) {
    return res.status(404).json({ erro: 'Produto não encontrado' })
  }

  salvarProdutos(novoArray)

  res.json({ mensagem: 'Produto removido com sucesso' })
});

app.get('/', (req, res) => {
  res.send('API de Produtos funcionando');
});

app.listen(3000, () => {
  console.log(`Servidor rodando em http://localhost:3000`);
});
