// 1. Pede o número com a frase que você pediu
let numero = Number(prompt("Escreva um número de 1 a 10 para multiplicar"));

// 2. Cria o "baú" de texto começando com a frase inicial que você quer
let resultadoFinal = "O resultado da multiplicação é:\n";

// 3. O loop calcula e vai grudando linha por linha no baú
for (let i = 1; i <= 10; i++) {
    resultadoFinal = resultadoFinal + `${numero} x ${i} = ${numero * i}\n`;
}

// 4. Mostra a mensagem completa de uma vez só na tela
alert(resultadoFinal);