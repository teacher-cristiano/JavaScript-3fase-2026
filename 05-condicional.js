const nota = 2.0
// let resultado

let resultado = ["Aprovado", "Recuperação", "Reprovado"]

let rs


// if(nota >= 7){
//     console.log("Aprovado")
// }else if(nota >= 4){
//     console.log("Recuperação")
// }else{
//     console.log("Reprovado")
// }

// if(nota >= 7){
//     resultado = "Aprovado"
// }else if(nota >= 4){
//     resultado = "Recuperação"
// }else{
//     resultado = "Reprovado"
// }

if(nota >= 7){
    rs = resultado[0]
}else if(nota >= 4){
    rs = resultado[1]
}else{
    rs = resultado[2]
}

console.log("O aluno Jorge tirou a nota " + nota.toFixed(1) + " e está " 
    + rs)