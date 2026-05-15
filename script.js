alert("Olá! Bem vindo ao jogo do Número Secreto.");

let chute;
let numeroMaximo = parseInt(prompt('Digite o valor máximo para o jogo'))
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let contador = 0;
let singularPlural;


while (chute != numeroSecreto){
    chute = parseInt(prompt(`Digite um número entre 1 e ${numeroMaximo}`));
    contador++;
    if (chute == numeroSecreto){
       break; 
    }
    else{
        let tamanho = chute < numeroSecreto ? 'maior' : 'menor'
        alert(`O número secreto é ${tamanho}.`);
    }
}
singularPlural = contador > 1 ? 'tentativas' : 'tentativa'
alert(`Parabéns! Você acertou o número secreto com ${contador} ${singularPlural}.`)
