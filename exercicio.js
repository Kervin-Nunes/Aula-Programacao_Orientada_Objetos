// 1. Classe base: a abstração
class Animal {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Eu sou ${this.nome} e tenho ${this.idade} anos.`);
    }
}

// 2. Classes herdeiras
class Cachorro extends Animal {
    constructor(nome, idade, raca) {
        super(nome, idade);   // chama o constructor do Animal
        this.raca = raca;     // propriedade só do cachorro
    }

    latir() {
        console.log("Au au!");
    }
}

class Gato extends Animal {
    constructor(nome, idade, corDoPelo) {
        super(nome, idade);
        this.corDoPelo = corDoPelo;
    }

    miar() {
        console.log("Miau!");
    }
}

// 3. Instâncias
const animal1 = new Animal("Bicho", 3);
const cachorro1 = new Cachorro("Rex", 5, "Labrador");
const gato1 = new Gato("Mimi", 2, "Branco");

animal1.apresentar();    // Eu sou Bicho e tenho 3 anos.
cachorro1.apresentar();  // herdado do Animal
cachorro1.latir();       // Au au!
gato1.apresentar();      // herdado do Animal
gato1.miar();            // Miau!