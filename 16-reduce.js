// const numeros = [10, 20, 30, 40, 50];

// const soma = numeros.reduce( (acumulador, numero) => acumulador + numero, 0)

// console.log(
//     `A soma dos números é ${soma}`
// )


//======================================================================
    
const notas = [7, 8, 6, 9];

const media = notas.reduce((acc, nota, index, array) => {
  acc += nota;
  if (index === array.length - 1) {
    return acc / array.length;
  }
  return acc;
}, 0);

console.log(media);