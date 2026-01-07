let tabuleiro = ["","","","","","","","",""];//Array que representa o tabuleiro

let jogadorAtual = "X";//Representa o jogador atual

//Combinções vencedoras
const combinacoesVitoria = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

const celulas = document.querySelectorAll(".celula");
const status = document.getElementById("status");
const botaoReiniciar = document.getElementById("reiniciar");

celulas.forEach(celula =>{
    celula.addEventListener('click',clicarCelula);
})

//Indentifica e associa qual célula está clicando
function clicarCelula(e){
    const index = e.target.dataset.index;

    if (tabuleiro[index] !== "") return;

    e.target.textContent = jogadorAtual;
    tabuleiro[index] = jogadorAtual;

    if (verificarVitoria()){
        status.innerText = `Jogador ${jogadorAtual} venceu!`;
        desativarJogo();
        return;
    }

    if (tabuleiro.every(c => c !== "")){
        status.innerText = "Empate!";
        return;
    }

    trocarJogador();

}

function trocarJogador(){
    jogadorAtual = jogadorAtual === "X" ? "O": "X";
    status.innerText = `Vez do jogador atual ${jogadorAtual}`;
}


// Retorna true se um jogador completou a combinção de vitório
function verificarVitoria(){
    return combinacoesVitoria.some(combinacao => 
        combinacao.every(index => 
            tabuleiro[index] === jogadorAtual
        )
    );
}

function desativarJogo(){
    celulas.forEach(celula => {
        celula.style.pointerEvents = "none";
    });
}

// Reiniciar

botaoReiniciar.addEventListener("click", () => {
    tabuleiro = ["","","","","","","","",""];
    jogadorAtual = "X";
    status.innerText = "Vez do jogador X";

    celulas.forEach(celula => {
        celula.textContent = "";
        celula.style.pointerEvents = "auto";
    })
})