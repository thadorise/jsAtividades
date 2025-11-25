class Pessoa {
    constructor(nome, idade, documento) {
        this.nome = nome;
        this.idade = idade;
        this.documento = documento;
    }

    
    apresentar() {
        return(`Visitante ${this.nome}, com ${this.idade} anos, portador do documento ${this.documento}.`);
    }
}

let p1 = new Pessoa("Ana", 28, "MG-12.345.678");
console.log(p1.apresentar());