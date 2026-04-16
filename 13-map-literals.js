const movie = {titulo: "Mad Max", diretor: "George Miller", produtor: "Warner Bros"}

for(let filme in movie){
    console.log(
        filme + " "  + movie[filme]
    )

}

// const filmes1 = 
// [
//     {titulo: "Mad Max", diretor: "George Miller", produtor: "Warner Bros"},
//     {titulo: "Shrek", diretor: "Andrew Adamson", produtor: "Dreamworks"},
//     {titulo: "Gremlins", diretor: "Joe Dante", produtor: "Warner Bros"},
//     {titulo: "Hobbit", diretor: "Peter Jackson", produtor: "Warner Bros"}
// ]


// let filmes = filmes1.map( (filme) => 
//     `Filme: ${filme.titulo} Diretor: ${filme.diretor} Produção: ${filme.produtor}`
// )

// console.log(filmes)



// filmes.forEach(
//     item => {
//         console.log(item)
//         console.log('---------------------')
//     }
// )