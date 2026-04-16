function verificaMedia(notas){
    let soma = 0
    for(let i = 0; i < notas.length; i++){
        soma += notas[i]
    }

    const media = soma / notas.length

    return media >= 7 ? "Aprovado" : media >= 5? "Recuperação" : "Reprovado"
}

console.log(verificaMedia([8,10,8,2]))