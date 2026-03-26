// Base de Dados das Cartas
const database = [
    // AZUL
    { id: 'azul1', color: 'azul', img: 'assets/cartoes/azul1.jpg', q: 'Qual estado possui o maior parque industrial do país?', options: ['A) São Paulo', 'B) Amazonas', 'C) Pará', 'D) Maranhão'], ans: 0 },
    { id: 'azul2', color: 'azul', img: 'assets/cartoes/azul2.jpg', q: 'Esse fenômeno é chamado de:', options: ['A) Desertificação', 'B) Urbanização', 'C) Reflorestamento', 'D) Mineração'], ans: 1 },
    { id: 'azul3', color: 'azul', img: 'assets/cartoes/azul3.jpg', q: 'Qual produto agrícola é amplamente produzido?', options: ['A) Soja', 'B) Algodão Egípcio', 'C) Chá', 'D) Cacau'], ans: 0 },
    { id: 'azul4', color: 'azul', img: 'assets/cartoes/azul4.jpg', q: 'Qual meio de transporte é mais utilizado para cargas no Brasil?', options: ['A) Rodovias', 'B) Hidrovias', 'C) Aerovias', 'D) Ferrovias'], ans: 0 },
    { id: 'azul5', color: 'azul', img: 'assets/cartoes/azul5.jpg', q: 'O que significa PIB?', options: ['A) Produto Industrial Básico', 'B) Produto Interno Bruto', 'C) Produção Internacional Brasileira', 'D) Processo Industrial Básico'], ans: 1 },
    { id: 'azul6', color: 'azul', img: 'assets/cartoes/azul6.jpg', q: 'Qual atividade econômica é importante no Sul?', options: ['A) Pecuária e agricultura', 'B) Extração de petróleo', 'C) Pesca no mar', 'D) Mineração de ouro'], ans: 0 },
    { id: 'azul7', color: 'azul', img: 'assets/cartoes/azul7.jpg', q: 'Industrialização significa:', options: ['A) produção agrícola', 'B) produção em fábricas', 'C) extração mineral', 'D) turismo'], ans: 1 },
    { id: 'azul8', color: 'azul', img: 'assets/cartoes/azul8.jpg', q: 'Qual cidade é considerada o principal centro financeiro do Brasil?', options: ['A) Rio de Janeiro', 'B) São Paulo', 'C) Salvador', 'D) Manaus'], ans: 1 },
    // LARANJA
    { id: 'laranja1', color: 'laranja', img: 'assets/cartoes/laranja1.jpg', q: 'Qual atividade econômica predominou no período colonial?', options: ['A) Café.', 'B) Cana-de-açúcar.', 'C) Soja.', 'D) Borracha.'], ans: 1 },
    { id: 'laranja2', color: 'laranja', img: 'assets/cartoes/laranja2.jpg', q: 'O clima semiárido caracteriza-se por:', options: ['A) Chuvas abundantes.', 'B) Temperaturas baixas.', 'C) Pouca chuva e longos períodos de seca.', 'D) Neve frequente.'], ans: 2 },
    { id: 'laranja3', color: 'laranja', img: 'assets/cartoes/laranja3.jpg', q: 'Em qual região ela predomina?', options: ['A) Amazônia.', 'B) Nordeste.', 'C) Sul.', 'D) Centro-Oeste.'], ans: 1 },
    { id: 'laranja4', color: 'laranja', img: 'assets/cartoes/laranja4.jpg', q: 'Qual cidade é um grande polo industrial nordestino?', options: ['A) Recife.', 'B) Manaus.', 'C) Porto Alegre.', 'D) Curitiba.'], ans: 0 },
    { id: 'laranja5', color: 'laranja', img: 'assets/cartoes/laranja5.jpg', q: 'O turismo na região é favorecido principalmente por:', options: ['A) Clima frio.', 'B) Praias e paisagens naturais.', 'C) Mineração.', 'D) Neve.'], ans: 1 },
    { id: 'laranja6', color: 'laranja', img: 'assets/cartoes/laranja6.jpg', q: 'Ele é conhecido como:', options: ['A) Rio da Integração Nacional.', 'B) Rio das Cataratas.', 'C) Rio das Montanhas.', 'D) Rio do Café.'], ans: 0 },
    { id: 'laranja7', color: 'laranja', img: 'assets/cartoes/laranja7.jpg', q: 'Qual manifestação cultural é típica da região?', options: ['A) Frevo.', 'B) Tango.', 'C) Flamenco.', 'D) Salsa.'], ans: 0 },
    { id: 'laranja8', color: 'laranja', img: 'assets/cartoes/laranja8.jpg', q: 'A fonte dessa energia é:', options: ['A) A água.', 'B) O vento.', 'C) A gasolina.', 'D) O carvão.'], ans: 1 },
    // VERDE
    { id: 'verde1', color: 'verde', img: 'assets/cartoes/verde1.jpg', q: 'Qual é o principal bioma da Amazônia?', options: ['A) Cerrado', 'B) Mata Atlântica', 'C) Floresta Equatorial', 'D) Caatinga'], ans: 2 },
    { id: 'verde2', color: 'verde', img: 'assets/cartoes/verde2.jpg', q: 'Qual é o maior rio em volume de água do mundo?', options: ['A) Rio Amazonas', 'B) Rio São Francisco', 'C) Rio Paraná', 'D) Rio Tocantins'], ans: 0 },
    { id: 'verde3', color: 'verde', img: 'assets/cartoes/verde3.jpg', q: 'Qual mineral é amplamente explorado na Serra dos Carajás?', options: ['A) Ouro', 'B) Ferro', 'C) Cobre', 'D) Prata'], ans: 1 },
    { id: 'verde4', color: 'verde', img: 'assets/cartoes/verde4.jpg', q: 'Qual foi um dos principais objetivos da ocupação da Amazônia?', options: ['A) Desenvolver o turismo', 'B) Integrar o território nacional', 'C) Criar reservas indígenas', 'D) Construir universidades'], ans: 1 },
    { id: 'verde5', color: 'verde', img: 'assets/cartoes/verde5.jpg', q: 'O que significa baixa densidade populacional?', options: ['A) Muitas pessoas em pouco espaço', 'B) Poucas pessoas em grande área', 'C) Muitas cidades grandes', 'D) Muitos turistas'], ans: 1 },
    { id: 'verde6', color: 'verde', img: 'assets/cartoes/verde6.jpg', q: 'Biodiversidade significa:', options: ['A) Variedade de seres vivos', 'B) Quantidade de rios', 'C) Quantidade de cidades', 'D) Variedade de climas'], ans: 0 },
    { id: 'verde7', color: 'verde', img: 'assets/cartoes/verde7.jpg', q: 'A floresta contribui para:', options: ['A) O aumento da desertificação', 'B) A regulação do clima e das chuvas', 'C) O aumento da poluição', 'D) A redução dos rios'], ans: 1 },
    { id: 'verde8', color: 'verde', img: 'assets/cartoes/verde8.jpg', q: 'Qual é o principal objetivo dessas áreas?', options: ['A) Proteger a natureza', 'B) Explorar minerais', 'C) Construir cidades', 'D) Criar indústrias'], ans: 0 }
];

let players = [];
let currentPlayerIndex = 0;
let deck = [];
let currentCard = null;

// Configuração Inicial
function selectPlayerCount(count) {
    document.getElementById('player-count-selection').classList.add('hidden');
    const namesDiv = document.getElementById('names-inputs');
    namesDiv.innerHTML = '';
    for(let i=1; i<=count; i++) {
        namesDiv.innerHTML += `<input type="text" id="p${i}-name" placeholder="Nome do Jogador ${i}" required>`;
    }
    document.getElementById('player-names-selection').classList.remove('hidden');
}

function startGame() {
    const inputs = document.querySelectorAll('#names-inputs input');
    players = [];
    inputs.forEach(input => {
        let name = input.value.trim() || `Jogador ${players.length + 1}`;
        players.push({ name: name.toUpperCase(), verde: 0, laranja: 0, azul: 0, acertos: 0, erros: 0 });
    });

    if(players.length === 0) return alert("Selecione pelo menos 1 jogador.");

    // Embaralhar cartas
    deck = [...database].sort(() => Math.random() - 0.5);
    
    document.getElementById('setup-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    
    updateScoreboard();
    updateTurnIndicator();
}

function updateScoreboard() {
    const tbody = document.getElementById('scoreboard-body');
    tbody.innerHTML = '';
    players.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td style="color: green; font-weight: bold;">${p.verde}</td>
                <td style="color: orange; font-weight: bold;">${p.laranja}</td>
                <td style="color: blue; font-weight: bold;">${p.azul}</td>
                <td>${p.acertos}</td>
                <td style="color: red;">${p.erros}</td>
            </tr>
        `;
    });
    document.getElementById('cards-left').innerHTML = `Cartas restantes: <span>${deck.length}</span>`;
}

function updateTurnIndicator() {
    if (players.length > 0) {
        document.querySelector('#turn-indicator span').innerText = players[currentPlayerIndex].name;
    }
}

// Lógica de Compra e Resposta
function drawCard() {
    if (deck.length === 0) return endGame();

    currentCard = deck.pop();
    
    // Atualiza Modal
    document.getElementById('modal-card-img').src = currentCard.img;
    document.getElementById('modal-question').innerText = currentCard.q;
    
    const optionsDiv = document.getElementById('modal-options');
    optionsDiv.innerHTML = '';
    
    currentCard.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });

    document.getElementById('card-modal').classList.remove('hidden');
}

function checkAnswer(selectedIndex) {
    let player = players[currentPlayerIndex];
    
    if (selectedIndex === currentCard.ans) {
        // Acertou
        alert("Resposta Correta!");
        player[currentCard.color]++;
        player.acertos++;
    } else {
        // Errou
        alert(`Resposta Incorreta! A resposta certa era a: ${currentCard.options[currentCard.ans]}`);
        player.erros++;
    }

    // Fechar Modal
    document.getElementById('card-modal').classList.add('hidden');
    
    // Passar a vez
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    
    updateScoreboard();
    updateTurnIndicator();

    if (deck.length === 0) {
        endGame();
    }
}

function endGame() {
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('end-screen').classList.add('active');
    
    // Calcular vencedor
    let winner = players.reduce((prev, current) => (prev.acertos > current.acertos) ? prev : current);
    
    document.getElementById('winner-announcement').innerText = `O Vencedor é ${winner.name} com ${winner.acertos} acertos!`;
}