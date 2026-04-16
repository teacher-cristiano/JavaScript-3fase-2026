let filmes1 = ["Mad Max", "Shrek", "Gremlins", "Hobbit"]

// for(let filme of filmes){
//     console.log(filme)
// }

// let cinema = filmes1.map( (filme) => "Filme: " + filme)

// console.log(cinema)

let filmes2 = ["Senhor dos Anéis", "Harry Potter", "Trovão Azul", "Rocky"]

const todos = [...filmes1, ...filmes2]  //spread

// todos.forEach(element => {
//     console.log(element)
//     console.log('')
// });

const lista = todos.map( (filme) => "Filme: " + filme)

console.log(lista)