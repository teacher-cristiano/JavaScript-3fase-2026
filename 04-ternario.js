// ==, >=, !=

const v1 = 20
const v2 = 15

const verificarPar = v2 % 2 === 0

console.log(
    `
    ${verificarPar ? "Valor Par" : "Valor Ímpar"}
    `
)

const carteira = true
const idade = 18

const resultado =  idade >= 18 && carteira

console.log(`${resultado ? "pode dirigir" : "não pode dirigir"} `)