const express = require("express")
const estoque = require("../services/estoque")

const router = express.Router()

router.get("/produtos", async (req, res, next) => {
    try {
        res.json(await estoque.listar())
    } catch (erro) {
        next(erro)
    }
})

router.post("/produtos", async (req, res, next) => {
    try {
        const { nome, preco, quantidade } = req.body

        if (!nome || !Number.isFinite(preco) || preco <= 0 ||
            !Number.isInteger(quantidade) || quantidade < 0) {
            return res.status(400).json({ erro: "Dados inválidos" })
        }

        const produto = await estoque.cadastrar(req.body)
        res.status(201).json(produto)
    } catch (erro) {
        next(erro)
    }
})

router.put("/produtos/:id", async (req, res, next) => {
    try {
        const produto = await estoque.atualizar(req.params.id, req.body)

        if (!produto) {
            return res.status(404).json({ erro: "Produto não encontrado" })
        }

        res.json(produto)
    } catch (erro) {
        next(erro)
    }
})

router.delete("/produtos/:id", async (req, res, next) => {
    try {
        const excluido = await estoque.excluir(req.params.id)

        if (!excluido) {
            return res.status(404).json({ erro: "Produto não encontrado" })
        }

        res.json({ mensagem: "Produto excluído com sucesso" })
    } catch (erro) {
        next(erro)
    }
})

router.post("/produtos/:id/entrada", async (req, res, next) => {
    try {
        const { quantidade } = req.body

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            return res.status(400).json({ erro: "Quantidade inválida" })
        }

        const produto = await estoque.movimentar(
            req.params.id, quantidade, "entrada"
        )

        if (!produto) {
            return res.status(404).json({ erro: "Produto não encontrado" })
        }

        res.json(produto)
    } catch (erro) {
        next(erro)
    }
})

router.post("/produtos/:id/saida", async (req, res, next) => {
    try {
        const { quantidade } = req.body

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            return res.status(400).json({ erro: "Quantidade inválida" })
        }

        const produto = await estoque.movimentar(
            req.params.id, quantidade, "saida"
        )

        if (!produto) {
            return res.status(404).json({ erro: "Produto não encontrado" })
        }

        if (produto === "Estoque insuficiente") {
            return res.status(400).json({ erro: produto })
        }

        res.json(produto)
    } catch (erro) {
        next(erro)
    }
})

router.get("/estoque-baixo", async (req, res, next) => {
    try {
        const produtos = await estoque.listar()
        res.json(produtos.filter(p => p.quantidade <= 5))
    } catch (erro) {
        next(erro)
    }
})

module.exports = router