const express = require("express")
const produtos = require("./produtos")

const router = express.Router()

router.use(produtos)

module.exports = router