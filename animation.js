// Função genérica para transição de telas
function irPara(telaAtual, proximaTela) {
    document.getElementById(telaAtual).classList.remove('active');
    document.getElementById(proximaTela).classList.add('active');
}

// Lógica da Tela de Autenticação
function verificarNome() {
    const nome = document.getElementById('nome-usuaria').value.trim().toLowerCase();
    const msg = document.getElementById('auth-msg');

    if (nome === 'Carol' || nome === 'carol' || nome === 'Ana Carolina' || nome === 'ana carolina') {
        msg.textContent = "Usuária autenticada com sucesso.";
        msg.className = "sys-msg success";
        msg.classList.remove('hidden');
        
        // Aguarda 1.5s e muda de tela
        setTimeout(() => {
            irPara('tela-auth', 'tela-etapa1');
        }, 1500);
    }
    
    else {
        msg.textContent = "Usuária reconhecida, mas há fortes indícios de que você não seja a Carol.";
        msg.className = "sys-msg error";
        msg.classList.remove('hidden');
    }
}

// Lógica da Etapa 1 (Qualquer botão dá sucesso)
function validarEtapa1() {
    document.getElementById('etapa1-msg').classList.remove('hidden');
    document.getElementById('btn-next1').classList.remove('hidden');
}

// Lógica do Minijogo (Etapa 3)
let coracoesRestantes = 5;

function iniciarMinijogo() {
    irPara('tela-etapa2', 'tela-etapa3');
    const area = document.getElementById('area-jogo');
    area.innerHTML = ''; // Limpa a área
    coracoesRestantes = 5;
    document.getElementById('contador-coracoes').innerText = coracoesRestantes;

    // Criar 5 corações em posições aleatórias
    for (let i = 0; i < 5; i++) {
        let coracao = document.createElement('div');
        coracao.innerHTML = '❤️';
        coracao.className = 'heart-click';
        
        // Posição aleatória (evitando bordas extremas)
        coracao.style.top = Math.floor(Math.random() * 70) + 10 + '%';
        coracao.style.left = Math.floor(Math.random() * 80) + 10 + '%';
        
        // Evento de clique
        coracao.onclick = function() {
            this.remove(); // Remove o coração clicado
            coracoesRestantes--;
            document.getElementById('contador-coracoes').innerText = coracoesRestantes;
            
            if (coracoesRestantes === 0) {
                document.getElementById('msg-conquista').classList.remove('hidden');
                document.getElementById('btn-next3').classList.remove('hidden');
            }
        };
        
        area.appendChild(coracao);
    }
}

// Lógica do Quiz (Etapa 5)
function erroQuiz(idMsg) {
    const msg = document.getElementById(idMsg);
    msg.classList.remove('hidden');
    // Esconde a mensagem de erro após 2 segundos
    setTimeout(() => {
        msg.classList.add('hidden');
    }, 2000);
}

function acertoQuiz1() {
    document.getElementById('quiz-q1').classList.add('hidden');
    document.getElementById('quiz-q2').classList.remove('hidden');
}

function acertoQuiz2() {
    irPara('tela-etapa5', 'tela-final');
    iniciarChuvaDeCoracoes();
}

// Lógica da Animação Final (Chuva de corações)
function iniciarChuvaDeCoracoes() {
    const coracoes = ['🤍', '✨', '💙'];
    
    // Cria um novo coração a cada 300ms
    setInterval(() => {
        const coracao = document.createElement('div');
        coracao.className = 'falling-heart';
        
        // Sorteia qual emoji vai cair
        coracao.innerText = coracoes[Math.floor(Math.random() * coracoes.length)];
        
        // Posição horizontal aleatória
        coracao.style.left = Math.random() * 100 + 'vw';
        
        // Duração da queda aleatória entre 3s e 6s
        coracao.style.animationDuration = Math.random() * 3 + 3 + 's';
        
        document.body.appendChild(coracao);

        // Remove o coração do DOM após a animação para não pesar a memória
        setTimeout(() => {
            coracao.remove();
        }, 6000);
    }, 300);
}