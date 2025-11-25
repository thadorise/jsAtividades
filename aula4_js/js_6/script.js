let lista = ["bacon", "tempero verde", "queijo ralado", "farinha", "500g de macarrão"];

lista.push("manteiga");
lista.push("leite");

for (let i = 0; i < lista.length; i++) {
    console.log(`Item ${i + 1}: ${lista[i]}`);
}