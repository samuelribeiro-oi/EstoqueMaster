
const prompt = require("prompt-sync")()
const estoque = require("./services/estoque")

async function menu() {
    let opcao = ""

    while (opcao !== "6") {
        console.log("\n===== ESTOQUEMASTER =====")
        console.log("1 - Cadastrar produto")
        console.log("2 - Listar produtos")
        console.log("3 - Atualizar produto")
        console.log("4 - Excluir produto")
        console.log("5 - Estoque baixo")
        console.log("6 - Sair")

        opcao = prompt("Escolha uma opção: ")

        if (opcao === "1") {
            const nome = prompt("Nome: ")
            const preco = Number(prompt("Preço: "))
            const quantidade = Number(prompt("Quantidade: "))

            if (nome === "" || preco <= 0 || quantidade < 0) {
                console.log("Dados inválidos!")
            } else {
                await estoque.cadastrar({ nome, preco, quantidade })
                console.log("Produto cadastrado!")
            }
        }

        else if (opcao === "2") {
            const produtos = await estoque.listar()

            if (produtos.length === 0) {
                console.log("Nenhum produto cadastrado.")
            } else {
                produtos.forEach(produto => {
                    console.log("--------------------")
                    console.log("ID:", produto.id)
                    console.log("Nome:", produto.nome)
                    console.log("Preço: R$", produto.preco)
                    console.log("Quantidade:", produto.quantidade)
                })
                console.log("--------------------")
            }
        }

        else if (opcao === "3") {
            const id = Number(prompt("ID do produto: "))
            const nome = prompt("Novo nome: ")
            const preco = Number(prompt("Novo preço: "))
            const quantidade = Number(prompt("Nova quantidade: "))

            const produto = await estoque.atualizar(id, {
                nome,
                preco,
                quantidade
            })

            if (produto) {
                console.log("Produto atualizado!")
            } else {
                console.log("Produto não encontrado.")
            }
        }

        else if (opcao === "4") {
            const id = Number(prompt("ID do produto: "))
            const resultado = await estoque.excluir(id)

            if (resultado) {
                console.log("Produto excluído!")
            } else {
                console.log("Produto não encontrado.")
            }
        }

        else if (opcao === "5") {
            const produtos = await estoque.listar()
            let encontrou = false

            produtos.forEach(produto => {
                if (produto.quantidade <= 5) {
                    console.log("Produto:", produto.nome)
                    console.log("Quantidade:", produto.quantidade)
                    encontrou = true
                }
            })

            if (!encontrou) {
                console.log("Nenhum produto com estoque baixo.")
            }
        }

        else if (opcao !== "6") {
            console.log("Opção inválida!")
        }
    }

    console.log("Sistema encerrado!")
}

menu()
