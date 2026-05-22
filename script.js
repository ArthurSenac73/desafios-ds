// Exercício 1
function exercicio1() {
    let nome = "Arthur";

    alert(nome);
    console.log(nome);
}

// Exercício 2
function exercicio2() {
    let idade = 18;

    alert("Minha idade é " + idade);
    console.log("Minha idade é " + idade);
}

// Exercício 3
function exercicio3() {
    let nome = prompt("Digite seu nome");

    alert("Olá " + nome);
    console.log("Olá " + nome);
}

// Exercício 4
function exercicio4() {
    let idade = Number(prompt("Digite sua idade"));

    if (idade >= 18) {
        alert("Maior de idade");
        console.log("Maior de idade");
    } else {
        alert("Menor de idade");
        console.log("Menor de idade");
    }
}

// Exercício 5
function exercicio5() {
    let nota = Number(prompt("Digite sua nota"));

    if (nota >= 7) {
        alert("Aprovado");
        console.log("Aprovado");
    } else {
        alert("Reprovado");
        console.log("Reprovado");
    }
}

// Exercício 6
function exercicio6() {
    let numero = Number(prompt("Digite um número"));

    if (numero >= 0) {
        alert("Número positivo");
        console.log("Número positivo");
    } else {
        alert("Número negativo");
        console.log("Número negativo");
    }
}

// Exercício 7
function mensagem() {
    alert("Olá, essa é uma mensagem");
    console.log("Olá, essa é uma mensagem");
}

function exercicio7() {
    mensagem();
}

// Exercício 8
function mostrarNome(nome) {
    alert(nome);
    console.log(nome);
}

function exercicio8() {
    let nome = prompt("Digite um nome");

    mostrarNome(nome);
}

// Exercício 9
function soma(numero1, numero2) {
    let resultado = numero1 + numero2;

    alert("Resultado: " + resultado);
    console.log(resultado);
}

function exercicio9() {
    let numero1 = Number(prompt("Digite o primeiro número"));
    let numero2 = Number(prompt("Digite o segundo número"));

    soma(numero1, numero2);
}

// Desafio Final
function desafioFinal() {
    let nome = prompt("Digite seu nome");
    let idade = Number(prompt("Digite sua idade"));
    let nota1 = Number(prompt("Digite a primeira nota"));
    let nota2 = Number(prompt("Digite a segunda nota"));

    let media = (nota1 + nota2) / 2;

    alert(
        "Nome: " + nome +
        "\nIdade: " + idade +
        "\nMédia: " + media
    );

    if (idade >= 18) {
        alert("Maior de idade");
    } else {
        alert("Menor de idade");
    }

    if (media >= 7) {
        alert("Aprovado");
    } else {
        alert("Reprovado");
    }

    console.log(nome);
    console.log(idade);
    console.log(media);
}