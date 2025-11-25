class Livro {
    constructor(titulo, autor, anoPublicacao) {
        this.titulo = titulo;
        this.autor = autor;
        this.anoPublicacao = anoPublicacao;
    }
    detalhes() {
        return `${this.titulo}, escrito por ${this.autor} em ${this.anoPublicacao}.`;
    }
}

let livro1 = new Livro("1984", "George Orwell", 1949);
let livro2 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);
console.log(livro1.detalhes());
console.log(livro2.detalhes());