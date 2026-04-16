let preco = 50.00;

if(preco >= 100){
    console.log("Livro Caro")
}else if(preco >=50){
    console.log("Preço Razoável")
}else{
    console.log("Preço Acessível")
}

//Operador Ternário
preco >= 100
    ? console.log("Livro Caro")
    : preco >= 50
    ? console.log("Preço Razoável")
    : console.log("Preço Acessível")