const express = require("express")

const app = express()

const rotas = require("./routes")

app.use(express.json())

app.use("/api", rotas)

app.get("/", (req, res) => {
    res.send("EstoqueMaster - Sistema de Controle de Estoque")
})

app.use((erro, req, res, next) => {
    console.error(erro.message)

    res.status(500).json({
        erro: "Erro interno do servidor"
    })
})

const PORTA = process.env.PORTA || 3000

app.listen(PORTA, () => {
    console.log("================================")
    console.log("        ESTOQUEMASTER")
    console.log("================================")
    console.log(`Servidor rodando na porta ${PORTA}`)
})