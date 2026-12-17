// Os objetos abaixo foram criados manualmente. Assim, cada carro novo precisa ser escrito separadamente
const carroDoJoao = {
    modelo: 'Fiesta',
    fabricante: 'Ford',
    anoModelo: 2020,
    anoFabricacao: 2019,
    acelerar: function() {
        console.log("vruuum")
    }
}
const carroDaMaria = {
    modelo: 'Ka',
    fabricante: 'Ford',
    anoModelo: 2021,
    anoFabricacao: 2020,
    acelerar: function() {
        console.log("vruuum")
    }
}

// Função construtora: cria objetos Carro a partir dos valores recebidos
function Carro(modelo, fabricante, anoModelo, anoFabricacao) {
    this.modelo = modelo;
    this.fabricante = fabricante;
    this.anoModelo = anoModelo;
    this.anoFabricacao = anoFabricacao;
    this.acelerar = function() {
        console.log("acelerar");
    }
}
const carroDoJoao2 = new Carro("Fiesta", "Ford", 2020, 2019);
const carroDaMaria2 = new Carro("Ka", "Ford", 2021, 2020)

console.log(carroDaMaria2);
console.log(carroDoJoao2);

// Variáveis usadas individualmente para armazenar os dados da pessoa
const nome = "Kervin";
const idade = 23;
const eMaiorDeIdade = true;
const conhecimentos = ["html", "css", "javascript"]; // Array de strings

const pessoa = {
    nome: nome,
    idade: idade,
    eMaiorDeIdade: eMaiorDeIdade,
    conhecimentos: conhecimentos,
}

// Exibe no console o valor de um atributo informado pelo nome
function exibeAtributo(nomeAtributo) {
    console.log(pessoa[nomeAtributo])
}

exibeAtributo('nome'); // Exibe o nome no console.log

pessoa['sobrenome'] = 'Souza'; // Adiciona a propriedade sobrenome ao objeto

Object.freeze(pessoa); // Impede alterações nas propriedades do objeto pessoa

pessoa.nome = 'João'; // Não altera o objeto, pois pessoa foi congelado

// Verifica se o valor da propriedade existe e não está vazio
if (pessoa['sobrenome']) {
    console.log("A pessoa tem um sobrenome")
}
if ('sobrenome' in pessoa) { // Verifica se a propriedade existe, mesmo que o valor seja vazio
    console.log('Tem sobrenome');
}

console.log(pessoa.nome)
console.log(pessoa['nome'])

// Object.keys retorna as propriedades; length informa a quantidade de atributos
console.log(Object.keys(pessoa).length)
console.log(Object.values(pessoa)) // Exibe os valores das propriedades