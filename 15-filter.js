const filmes1 = 
[
    {titulo: "Mad Max", diretor: "George Miller", produtor: "Warner Bros"},
    {titulo: "Shrek", diretor: "Andrew Adamson", produtor: "Dreamworks"},
    {titulo: "Gremlins", diretor: "Joe Dante", produtor: "Warner Bros"},
    {titulo: "Hobbit", diretor: "Peter Jackson", produtor: "Warner Bros"}
]


let filmes = filmes1.filter( (filme) => filme.produtor === "Warner Bros")

// console.log(filmes)


filmes.forEach(
    filme => {
        console.log(
            `Titulo: ${filme.titulo} \nDiretor: ${filme.diretor} \n`
        )
    }
)