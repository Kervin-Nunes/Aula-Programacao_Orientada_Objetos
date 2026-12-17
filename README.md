# Programação Orientada a Objetos em JavaScript 🧱

Repositório de estudo sobre os conceitos básicos de **Programação Orientada a Objetos (POO)** em JavaScript, com exercícios práticos feitos durante o curso.

## 📁 Arquivos

### `main.js` — Fundamentos de objetos
- Criação de objetos literais e a repetição de código que isso gera
- **Função construtora** com `new` para fabricar vários objetos (`Carro`)
- Acesso a propriedades por ponto e por colchetes
- `Object.freeze`, operador `in`, `Object.keys` e `Object.values`

### `funcionario.js` — Encapsulamento, herança e polimorfismo
- **Encapsulamento:** salário protegido em uma variável privada, acessado só por `getSalario` e `setSalario` (com validação de tipo)
- **Herança com funções construtoras:** `Funcionario` herda de `Pessoa`; `Estagiario` e `Gerente` herdam de `Funcionario` usando `.call()`
- **Polimorfismo:** o método `aumento()` é sobrescrito em cada classe (10% para funcionário, 7% para estagiário e 15% para gerente)

### `exercicio.js` — Classes com `class` e `extends`
- Classe base `Animal` (a abstração)
- Duas classes herdeiras: `Cachorro` e `Gato`, com `extends` e `super()`
- Três instâncias criadas com `new`, usando métodos herdados e próprios

## 🛠 Tecnologias utilizadas

- JavaScript (ES6+)

## 🚀 Como rodar

Com o [Node.js](https://nodejs.org) instalado, execute no terminal:

```bash
node exercicio.js
node funcionario.js
node main.js
```

## 💡 Conceitos praticados

Abstração · Classes · Instâncias · `this` · `new` · Encapsulamento · Herança · `super` · Polimorfismo
