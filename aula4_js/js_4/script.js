
let precOriginal = 100;
let desconto = 15/100;
let precFinal = precOriginal - (precOriginal * desconto);

console.log(`O preço original era ${precOriginal.toFixed(2)} e o preço final com desconto é R$ ${precFinal.toFixed(2)}`);