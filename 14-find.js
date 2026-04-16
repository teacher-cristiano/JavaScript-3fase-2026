const filmes1 = 
[
    {titulo: "Mad Max", diretor: "George Miller", produtor: "Warner Bros"},
    {titulo: "Shrek", diretor: "Andrew Adamson", produtor: "Dreamworks"},
    {titulo: "Gremlins", diretor: "Joe Dante", produtor: "Warner Bros"},
    {titulo: "Hobbit", diretor: "Peter Jackson", produtor: "Warner Bros"}
]

let filmes = filmes1.find( (filme) => filme.diretor === "Peter Jackson")

// console.log(filmes)

if (filmes) {
  console.log(
    `Título: ${filmes.titulo}`
  );
} else {
  console.log("Nenhum filme encontrado para esse diretor.");
}