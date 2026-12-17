// Classe base: representa uma pessoa e define um comportamento comum.
function Pessoa(nome) {
    this.nome = nome;

    // Exibe uma saudação usando o nome da pessoa.
    this.dizOi = function() {
        console.log(this.nome + " Diz Olá");
    }
}

// Funcionário herda os dados e comportamentos de Pessoa.
function Funcionario(nome, cargo, salario) {
    this.cargo = cargo;

    // O salário fica protegido no escopo da função e é acessado pelos métodos.
    let _salario = salario;

    // Retorna o salário atual.
    this.getSalario = function() {
        return _salario;
    }

    // Atualiza o salário somente quando o valor recebido é numérico.
    this.setSalario = function (valor) {
        if (typeof valor === 'number') {
            _salario = valor;
        }
    }

    // Aplica o aumento padrão de funcionário.
    this.aumento = function() {
        const novoSalario = salario * 1.1;
        _salario = novoSalario
    }

    // Exibe o cargo do funcionário.
    this.dizCargo = function() {
        console.log(this.cargo);
    }

    // Inicializa os atributos e métodos herdados de Pessoa.
    Pessoa.call(this, nome);
}

// Estagiário é um tipo de funcionário com aumento próprio.
function Estagiario(nome) {
    Funcionario.call(this, nome, "Estagiário", 2000);

    // Sobrescreve o aumento padrão para aplicar 7%.
    this.aumento = function() {
        const novoSalario = this.getSalario() * 1.07;
        this.setSalario(novoSalario)
    }
}

// Gerente é um tipo de funcionário com aumento próprio.
function Gerente(nome) {
    Funcionario.call(this, nome, "Gerente", 10000);

    // Sobrescreve o aumento padrão para aplicar 15%.
    this.aumento = function() {
        const novoSalario = this.getSalario() * 1.15;
        this.setSalario(novoSalario)
    }
}

// Exemplos de criação dos diferentes tipos de pessoa/funcionário.
const funcionario1 = new Funcionario("Maria", "Dev Front-End", 5000);
const funcionario2 = new Estagiario("Pedro");
const funcionario3 = new Gerente("Paula");

// Executa o aumento de cada funcionário e exibe o salário atualizado.
funcionario1.aumento();
console.log(funcionario1.getSalario())

funcionario2.aumento();
console.log(funcionario2.getSalario())

funcionario3.aumento();
console.log(funcionario3.getSalario())