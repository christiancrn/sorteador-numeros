function sortear () {
    let quantidade = parseInt(document.getElementById("quantidade").value);// Obtém a quantidade de números a serem sorteados
    let de = parseInt(document.getElementById("de").value);// Obtém o valor mínimo do intervalo 
    let ate = parseInt(document.getElementById("ate").value);// Obtém o valor máximo do intervalo

    
    let sorteados = [];// Array para armazenar os números sorteados
    let numero;// Variável para armazenar o número gerado

    for (let i = 0; i < quantidade; i++) {//
        let numero = obterNumeroAleatorio(de, ate);// Gera um número aleatório

        while (sorteados.includes(numero)) {// Verifica se o número já foi sorteado
            numero = obterNumeroAleatorio(de, ate);// Gera um novo número se já foi sorteado
            alert('tentando obter número inédito');
        }
        sorteados.push(numero);//   Adiciona o número sorteado ao array
    }

    let resultado = document.getElementById("resultado");// Obtém o elemento onde o resultado será exibido
    resultado.innerHTML = `<label class="texto__paragrafo">${sorteados}</label>`;// Exibe os números sorteados
    alterarStatusBotao();// Chama a função para alterar o status do botão
}

function obterNumeroAleatorio (min, max) {// Função para gerar um número aleatório entre min e max
    return Math.floor(Math.random() * (max - min + 1)) + min;// Gera um número aleatório entre min e max (inclusive)
}

function alterarStatusBotao () {// Função para alterar o status do botão
    let botao = document.getElementById("btn-reiniciar");// Obtém o botão pelo ID
    if (botao.classList.contains('container__botao-desabilitado')){// Verifica se o botão está desabilitado
        botao.classList.remove('container__botao-desabilitado');// Remove a classe de botão desabilitado
        botao.classList.add('container__botao');// Adiciona a classe de botão habilitado

    }else{
        botao.classList.remove('container__botao');// Remove a classe de botão habilitado
        botao.classList.add('container__botao-desabilitado');// Adiciona a classe de botão desabilitado
    }
}

function reiniciar () {// Função para reiniciar o sorteio
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = "<label class=\"texto__paragrafo\">Números sorteados:  nenhum até agora</label>";// Limpa o resultado exibido
    alterarStatusBotao();// Chama a função para alterar o status do botão
}