const readline = require('readline-sync')

// Receber o Número

const numero = readline.question('Digite um número para ver a tabuada: ');
const num = parseInt(numero);

    if (isNaN(num)) {
        console.log('Por favor, digite um número válido.');
        return;
    }

    console.log(`Tabuada do ${num}:`);

//Gerar e Exibir a Tabuada
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }

//Identificar e Somar Apenas os Pares
    let somaPares100 = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            somaPares100 += i;
        }
    }
console.log(`A soma dos números pares de 1 a 100 é: ${somaPares100}`);
