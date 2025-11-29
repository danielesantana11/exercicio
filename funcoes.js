function questao1(){
    var metros = prompt("Digite o valor em metros");
    var cm=metros*100;
    alert (metros+ "metros equeibalem a "+cm+"centimetros")
}
function questao2() {
    var lado = prompt("Digite o lado do quadrado:");
    var area = lado * lado;
    var dobro = area * 2;

    alert("A área do quadrado é: " + area + 
          "\nO dobro da área é: " + dobro);
}
function questao3() {
    var ganhoHora = prompt("Quanto você ganha por hora?");
    var horasMes = prompt("Quantas horas você trabalhou no mês?");
    
    var salario = ganhoHora * horasMes;

    alert("Seu salário no mês é: R$ " + salario);
}
function questao4() {
    var f = prompt("Digite a temperatura em Fahrenheit:");
    var c = (5 * (f - 32)) / 9;

    alert(f + " °F equivalem a " + c.toFixed(2) + " °C");
}
function questao5() {
    var n1 = parseInt(prompt("Digite o primeiro número inteiro:"));
    var n2 = parseInt(prompt("Digite o segundo número inteiro:"));
    var n3 = parseFloat(prompt("Digite um número real:"));

    // a) produto do dobro do primeiro com metade do segundo
    var resultadoA = (2 * n1) * (n2 / 2);

    // b) soma do triplo do primeiro com o terceiro
    var resultadoB = (3 * n1) + n3;

    // c) terceiro elevado ao cubo
    var resultadoC = Math.pow(n3, 3);

    alert(
        "a) O produto do dobro do primeiro com metade do segundo é: " + resultadoA +
        "\n\nb) A soma do triplo do primeiro com o terceiro é: " + resultadoB +
        "\n\nc) O terceiro número elevado ao cubo é: " + resultadoC
    );
}
