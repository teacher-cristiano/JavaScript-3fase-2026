

function list(){
    let materiais = ["lápis", "borracha", "caderno"]
    materiais.push("caneta")
    return materiais
}

let materiais = list()

let lista = document.getElementById("lista")

for(let material of materiais){
    let item = document.createElement("p")
    item.textContent = material
    lista.appendChild(item)
}

