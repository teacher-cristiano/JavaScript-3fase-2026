// let nomes = ["Ana", "Joana", "Chico", "Antenor"]

// let verificaNome = nomes.includes("Pedro")

// console.log(verificaNome)

// let nomes = ["Ana", "Joana", "Chico", "Antenor", "Ana"]
// let cont = 0

// function procuraNome(nome){    

//     for(let n of nomes){
//         if(n === nome){
//             cont++
//         }
//     }

//     return cont
// }

// const procuraNome = (nome) => {

//     for(let n of nomes){
//         if(n === nome){
//             cont++
//         }
//     }

//     return cont
// }


// console.log(procuraNome("Ana"))

let nomes = ["Ana", "Joana", "Chico", "Antenor", "Ana"]

// function procuraNome(nome){
    
//     return nomes.filter( n => n === nome).length
// }

const procuraNome = (nome) => nomes.filter( n => n === nome).length



console.log(procuraNome("Ana"))