
const fs = require("fs/promises")

const ARQUIVO = "./data/produtos.json"

async function listar() {
    const dados = await fs.readFile(ARQUIVO, "utf-8")
    return JSON.parse(dados)
}

async function salvar(produtos) {
    await fs.writeFile(ARQUIVO, JSON.stringify(produtos, null, 2))
}

async function cadastrar(produto) {
    const produtos = await listar()

    let id = 1

    produtos.forEach(produto => {
        if (produto.id >= id) {
            id = produto.id + 1
        }
    })

    const novoProduto = {
        id,
        nome: produto.nome,
        preco: Number(produto.preco),
        quantidade: Number(produto.quantidade)
    }

    produtos.push(novoProduto)

    await salvar(produtos)

    return novoProduto
}

async function atualizar(id, dados) {
    const produtos = await listar()

    const indice = produtos.findIndex(p => p.id === Number(id))

    if (indice === -1) return null

    produtos[indice] = {
        ...produtos[indice],
        ...dados,
        id: Number(id)
    }

    await salvar(produtos)

    return produtos[indice]
}

async function excluir(id) {
    const produtos = await listar()

    const novosProdutos = produtos.filter(p => p.id !== Number(id))

    if (produtos.length === novosProdutos.length) return false

    await salvar(novosProdutos)

    return true
}

async function movimentar(id, quantidade, tipo) {
    const produtos = await listar()

    const produto = produtos.find(p => p.id === Number(id))

    if (!produto) return null

    if (tipo === "saida" && produto.quantidade < quantidade) {
        return "Estoque insuficiente"
    }

    if (tipo === "entrada") {
        produto.quantidade += quantidade
    } else {
        produto.quantidade -= quantidade
    }

    await salvar(produtos)

    return produto
}

module.exports = {
    listar,
    cadastrar,
    atualizar,
    excluir,
    movimentar
}
