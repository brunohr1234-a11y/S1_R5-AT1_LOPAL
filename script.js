let soma = 0
let contador = 0
let numero

while (true) {
    numero = Number(prompt("digite um numero (0 para parar):"));

    if(numero === 0) {
        break;
    }

    soma =+ numero;
    contador++
}

alert("soma dos numeros: "+ soma +  "\nQuantidade de numeros digitados:" + contador)