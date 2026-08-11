let nome;
let numero1;
let numero2;
let soma;
let sub;
let multi;
let div;

function calculadora(){
nome = prompt ("Qual é seu nome mardito");
alert("Olá," + nome + "! Seja bem vindo a nossa calculadora");
numero1 = Number (prompt ("Digite o primeiro numero"));
numero2 = Number(prompt ("digite o segundo numero"));
soma = numero1 + numero2;
sub = numero1 - numero2;
multi = numero1 * numero2;
div = numero1 / numero2;

alert("o reultado é: \nsoma: " + soma + " \nsubtração: " + sub + "\nmultiplicação: " + multi + "\ndivisão: " + div);





}