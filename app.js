let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

// Nova função para a fala, separada da exibição na tela
function falarTexto(texto) {
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    // O responsiveVoice foi movido para fora daqui
}

function exibirMensagemInicial() {
    let mensagemInicial = 'Escolha um número entre 1 e ' + numeroLimite;
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    // ERRO 1 CORRIGIDO AQUI
    exibirTextoNaTela('p', mensagemInicial);
    // Chamando a função de fala separadamente para a mensagem inicial
    falarTexto('Jogo do número secreto. ' + mensagemInicial); 
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        falarTexto('Acertou! ' + mensagemTentativas); // Adicionado chamada de fala aqui
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        let mensagemErro = '';
        if (chute > numeroSecreto) {
            mensagemErro = 'O número secreto é menor';
        } else {
            mensagemErro = 'O número secreto é maior';
        }
        exibirTextoNaTela('p', mensagemErro);
        falarTexto(mensagemErro); // Adicionado chamada de fala aqui
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        // A recursão não chama mais responsiveVoice.speak() indiretamente
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial(); // Esta função agora chama a fala
    document.getElementById('reiniciar').setAttribute('disabled', true)
}
