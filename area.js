        
        function calculoArea(frente, lateral){
            return frente * lateral
        }

        let x = Number(prompt("Digite o valor da frente do terreno: "))
        let y = Number(prompt("Digite o valor da lateral do terreno: "))

        let totalArea = calculoArea(x, y)

        let area = document.getElementById("area").innerHTML = "O total do terreno é: " + totalArea + "m²"

        

       