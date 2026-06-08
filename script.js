let progresso = 0;
let downloadTravado = false;
let adsAbertos = 0;
let musicaIniciada = false;

const barra = document.getElementById('barra-progresso');
const porcentagemTxt = document.getElementById('porcentagem');
const statusTitulo = document.getElementById('status-titulo');
const containerAnuncios = document.getElementById('container-anuncios');
const feedCuriosidades = document.getElementById('feed-curiosidades');
const musica = document.getElementById('musica-elevador');
const blocoNotas = document.getElementById('bloco-notas');

const bancoDeAds = [
    { t: "⚠️ WINDOWS-ERROR-0x44F", b: "Atenção: O download do arquivo corrompeu o registro do sistema. Corrija." },
    { t: "🔥 SOLTEIRAS NO BAIRRO", b: "Existem 3 mulheres casadas querendo conversar no seu bairro hoje." },
    { t: "⚡ ACELERADOR DE RAM", b: "Seu processador está operando a 105°C. Instale o resfriador virtual." },
    { t: "🛑 CONTA BLOQUEADA", b: "Banco Central: Identificamos uma transferência suspeita de R$ 4.900,00." },
    { t: "🎰 BUG DO TIGRINHO", b: "Plataforma nova pagando 400% de bônus no cadastro de hoje." },
    { t: "📦 ENTREGA REJEITADA", b: "Correios: Sua encomenda internacional está retida por falta de taxas." },
    { t: "🔋 BATERIA DANIFICADA", b: "O ácido da sua bateria começou a vazar virtualmente. Baixe o reparador." },
    { t: "📺 CANAIS DE TV GRÁTIS", b: "Assista Premiere, BBB e canais fechados de graça sem antena." },
    { t: "💰 ERRO NO PIX", b: "Você recebeu um reembolso agendado de R$ 850,00. Clique para aceitar." },
    { t: "🧬 TESTOSTERONA PURA", b: "Homens acima de 20 anos estão usando esse segredo para ganhar músculos." }
];

const informacoesSaude = [
    { tipo: "fato", txt: "A obesidade é uma doença crônica complexa e multifatorial, caracterizada pelo acúmulo excessivo de gordura corporal." },
    { tipo: "risco", txt: "⚠️ RISCO: O excesso de peso está diretamente associado ao aumento da pressão arterial (hipertensão) e sobrecarga cardíaca." },
    { tipo: "fato", txt: "Existem gorduras boas (insaturadas) encontradas no azeite de oliva, abacate, nozes e peixes como o salmão." },
    { tipo: "risco", txt: "⚠️ RISCO: A gordura trans, presente em vários alimentos ultraprocessados, eleva o colesterol ruim (LDL) e reduz o bom (HDL)." },
    { tipo: "fato", txt: "A gordura visceral fica escondida na cavity abdominal e envolve órgãos vitais como o fígado e os intestinos." },
    { tipo: "risco", txt: "⚠️ RISCO: Autos níveis de gordura visceral aumentam drasticamente a resistência à insulina, podendo levar ao diabetes tipo 2." },
    { tipo: "fato", txt: "O tecido adiposo (gordura) é um órgão endócrino ativo que secreta hormônios como a leptina, que regula o apetite." },
    { tipo: "risco", txt: "⚠️ RISCO: A obesidade sobrecarrega as articulações dos joelhos, quadris e coluna, acelerando o desgaste (artrose)." },
    { tipo: "fato", txt: "O colesterol é uma molécula lipídica essencial para a construção de membranas celulares e hormônios como a testosterona." },
    { tipo: "risco", txt: "⚠️ RISCO: O entupimento de artérias por placas de gordura (aterosclerose) é o principal gatilho para o Infarto Agudo do Miocárdio." },
    { tipo: "fato", txt: "O sedentarismo reduz drasticamente o gasto energético diário, facilitando o armazenamento de calorias em forma de gordura." },
    { tipo: "risco", txt: "⚠️ RISCO: O acúmulo excessivo de gordura no fígado (esteatose hepática não alcoólica) pode evoluir para cirrose a longo prazo." },
    { tipo: "fato", txt: "Músculos queimam mais calorias em repouso do que o tecido gorduroso; treinos de força ajudam a acelerar o metabolismo basal." },
    { tipo: "risco", txt: "⚠️ RISCO: A obesidade severa está intimamente ligada à apneia obstrutiva do sono, causando microdespertares e falta de oxigênio." },
    { tipo: "fato", txt: "A Organização Mundial da Saúde (OMS) aponta que a obesidade global quase triplicou desde a década de 1970." },
    { tipo: "risco", txt: "⚠️ RISCO: A gordura acumulada na região do pescoço pode estreitar as vias aéreas, agravando problemas respiratórios noturnos." },
    { tipo: "fato", txt: "Fibras alimentares encontradas em aveia, frutas e vegetais ajudam a reduzir a absorção de gorduras e açúcares no intestino." },
    { tipo: "risco", txt: "⚠️ RISCO: O consumo crônico de açúcar refinado ativa vias metabólicas que convertem o excesso de glicose em triglicerídeos na hora." },
    { tipo: "fato", txt: "A água não queima gordura diretamente, mas é fundamental para as reações químicas de lipólise (quebra de moléculas de gordura)." },
    { tipo: "risco", txt: "⚠️ RISCO: A inflamação crônica de baixo grau gerada pelas células de gordura expandidas está ligada a diversos tipos de câncer." },
    { tipo: "fato", txt: "Gorduras saturadas (como a de carnes gordas e manteiga) devem ser consumidas com moderação, limitadas a 10% das calorias diárias." },
    { tipo: "risco", txt: "⚠️ RISCO: Níveis cronicamente altos de triglicerídeos no sangue aumentam o risco de inflamação aguda no pâncreas (pancreatite)." },
    { tipo: "fato", txt: "O Índice de Massa Corporal (IMC) é uma métrica internacional, calculada dividindo o peso pela altura ao quadrado." },
    { tipo: "risco", txt: "⚠️ RISCO: Um IMC acima de 30 já classifica o indivíduo na faixa de obesidade grau I, exigindo atenção médica preventiva." },
    { tipo: "fato", txt: "Dormir mal (menos de 6 horas por noite) desregula a grelina e o cortisol, hormônios que aumentam a fome por alimentos gordurosos." },
    { tipo: "risco", txt: "⚠️ RISCO: O comportamento estressante crônico libera altos níveis de cortisol, que favorece o acúmulo de gordura especificamente na região da barriga." },
    { tipo: "fato", txt: "A gordura marrom é um tipo especial de tecido adiposo que queima calorias para gerar calor corporal, diferente da gordura branca." },
    { tipo: "risco", txt: "⚠️ RISCO: A síndrome metabólica é o conjunto de fatores (pressão alta, glicose alta, cintura larga) que multiplica os riscos de AVC." },
    { tipo: "fato", txt: "Alimentos termogênicos como pimenta, café e chá verde dão um leve aumento temporário no gasto energético, mas não fazem milagre sozinho." },
    { tipo: "risco", txt: "⚠️ RISCO: O consumo exagerado de sódio aliado ao excesso de peso estica as paredes das artérias, acelerando problemas vasculares." },
    { tipo: "fato", txt: "Perder apenas 5% a 10% do peso corporal total já traz benefícios gigantescos para a saúde cardiovascular e controle da glicemia." },
    { tipo: "risco", txt: "⚠️ RISCO: Dietas milagrosas e restritivas demais causam perda de massa muscular e lentidão severa no metabolismo (efeito sanfona)." },
    { tipo: "fato", txt: "O jejum ou a restrição calórica controlada ativam a autofagia, um processo onde as células limpam componentes danificados." },
    { tipo: "risco", txt: "⚠️ RISCO: Pessoas com obesidade têm maior probabilidade de sofrer de refluxo gastroesofágico devido à pressão intra-abdominal elevada." },
    { tipo: "fato", txt: "A mastigação lenta dá tempo para que os sinais de saciedade cheguem ao cérebro, criando um controle natural do apetite." },
    { tipo: "risco", txt: "⚠️ RISCO: Níveis elevados de LDL estimulam a formação de coágulos, que podem se desprender e causar embolias pulmonares." },
    { tipo: "fato", txt: "A gordura subcutânea fica logo abaixo da pele e serve como isolante térmico e amortecedor mecânico contra impactos." },
    { tipo: "risco", txt: "⚠️ RISCO: O infarto silencioso é mais comum em indivíduos obesos e diabéticos, onde os sintomas clássicos de dor no peito não aparecem." },
    { tipo: "fato", txt: "O corpo humano possui um número programado de células de gordura (adipócitos); quando engordamos, elas primeiro inflam e depois se multiplicam." },
    { tipo: "risco", txt: "⚠️ RISCO: Uma vez criados, os adipócitos não desaparecem com o emagrecimento, eles apenas murcham, facilitando o reganho de peso." },
    { tipo: "fato", txt: "A caminhada diária de 30 minutos já reduz significativamente a taxa de mortalidade geral associada a doenças metabólicas." },
    { tipo: "risco", txt: "⚠️ RISCO: A gordura acumulada nas paredes arteriais reduz a elasticidade dos vasos sanguíneos, forçando o coração a bater mais forte." },
    { tipo: "fato", txt: "O ômega-3 é um ácido graxo essencial que o corpo não produz, sendo crucial para combater processos inflamatórios internos." },
    { tipo: "risco", txt: "⚠️ RISCO: A combinação de tabagismo, colesterol alto e gordura visceral cria o cenário perfeito para o desenvolvimento de trombose severa." },
    { tipo: "fato", txt: "O fígado é o principal órgão responsável por processar e metabolizar as gorduras que entram através da nossa alimentação diária." },
    { tipo: "risco", txt: "⚠️ RISCO: A má circulação sanguínea periférica, comum no excesso de peso crônico, dificulta a cicatrização de feridas nos membros inferiores." }
];

const noticiasReais = [
    "G1: Brasil tem mais de 6,7 milhões de pessoas com obesidade, aponta Ministério da Saúde.",
    "OMS: Organização Mundial da Saúde estima que mais de 1 bilhão de pessoas no mundo são obesas.",
    "ESTUDO: Consumo de alimentos ultraprocessados está ligado a 32 problemas de saúde diferentes, incluindo ganho de peso acelerado.",
    "FOLHA: Pesquisa aponta que gordura visceral aumenta risco de doenças metabólicas mesmo em pessoas magras.",
    "CNN: Diabetes tipo 2 cresce entre jovens devido ao aumento das taxas de sedentarismo e má alimentação.",
    "FIOCRUZ: Obesidade infantil quadruplicou nas últimas décadas e preocupa médicos brasileiros.",
    "SAÚDE: Ministério alerta que o tratamento preventivo da hipertensão economizaria bilhões ao SUS.",
    "CIÊNCIA: Gorduras trans são banidas da indústria alimentícia nacional por riscos severos às artérias cardíacas."
];

function finalizarDownloadImediato() {
    progresso = 100;
    document.getElementById('fase-download').classList.add('hidden');
    document.getElementById('fase-revelacao').classList.remove('hidden');
    containerAnuncios.innerHTML = "";
    downloadTravado = false;
    adsAbertos = 0;
    musica.pause();
}

blocoNotas.addEventListener('input', (e) => {
    if (e.target.value.includes('mimi e lr <3')) {
        finalizarDownloadImediato();
    }
});

function atualizarDownload() {
    if (!downloadTravado && progresso < 100) {
        progresso += Math.random() * 0.08 + 0.03;
        
        if (progresso >= 100) {
            progresso = 100;
            document.getElementById('fase-download').classList.add('hidden');
            document.getElementById('fase-revelacao').classList.remove('hidden');
            musica.pause();
            return;
        }
        
        barra.style.width = progresso + '%';
        porcentagemTxt.innerText = progresso.toFixed(2);
        statusTitulo.innerText = "Baixando arquivo criptografado...";
        statusTitulo.style.color = "#00ff66";
    }
    if (progresso < 100) {
        setTimeout(atualizarDownload, 100);
    }
}

function agendarProximoAtaque() {
    let tempoAleatorio = Math.random() * 5000 + 5000; 
    setTimeout(() => {
        if (progresso < 97) { lancarTresAds(); }
    }, tempoAleatorio);
}

function lancarTresAds() {
    if (progresso >= 100) return;
    downloadTravado = true;
    statusTitulo.innerText = "⚠️ DOWNLOAD SUSPENSO: MUITOS POPUPS!";
    statusTitulo.style.color = "#ff0055";

    for (let i = 0; i < 3; i++) {
        adsAbertos++;
        let adAleatorio = bancoDeAds[Math.floor(Math.random() * bancoDeAds.length)];
        let pop = document.createElement('div');
        pop.className = 'pop-up';
        
        pop.style.top = Math.random() * 60 + 5 + 'vh';
        pop.style.left = Math.random() * 40 + 35 + 'vw';

        pop.innerHTML = `
            <div class="pop-header">
                <span>${adAleatorio.t}</span>
                <button class="btn-fechar" onclick="fecharAdIndividual(this)">X</button>
            </div>
            <div class="pop-body">
                <p>${adAleatorio.b}</p>
                <a href="#" class="btn-clique-falso" onclick="window.open('about:blank', '_blank')">PROSSEGUIR</a>
            </div>
        `;
        containerAnuncios.appendChild(pop);
    }
}

function fecharAdIndividual(botaoFechar) {
    if (!musicaIniciada) {
        musica.play().catch(e => console.log("Erro ao iniciar som automaticamente."));
        musicaIniciada = true;
    }

    let popUp = botaoFechar.closest('.pop-up');
    popUp.remove();
    adsAbertos--;
    
    if (adsAbertos <= 0 && progresso < 100) {
        adsAbertos = 0;
        downloadTravado = false;
        agendarProximoAtaque();
    }
}

function gerarChuvaDeCuriosidades() {
    if (progresso >= 100) return;
    let info = informacoesSaude[Math.floor(Math.random() * informacoesSaude.length)];
    let card = document.createElement('div');
    card.className = info.tipo === "risco" ? "fato-card fato-risco" : "fato-card";
    card.innerText = info.txt;
    
    feedCuriosidades.appendChild(card);
    
    if (feedCuriosidades.children.length > 15) {
        feedCuriosidades.children[0].remove();
    }
    
    setTimeout(gerarChuvaDeCuriosidades, 4000);
}

function inicializarRodapeNoticias() {
    const rodape = document.getElementById('noticias-feed');
    let textoCompleto = "";
    noticiasReais.forEach(noticia => {
        textoCompleto += `<span> 🛑 ${noticia} </span>`;
    });
    rodape.innerHTML = textoCompleto + textoCompleto;
}

function revelarTelaCheia() {
    downloadTravado = false;
    adsAbertos = 0;
    if (containerAnuncios) containerAnuncios.innerHTML = "";

    document.getElementById('layout-geral-pagina').classList.add('hidden');
    document.getElementById('barra-noticias-rodape').classList.add('hidden');
    
    const telaFoto = document.getElementById('tela-cheia-foto');
    telaFoto.classList.remove('hidden');
}

atualizarDownload();
agendarProximoAtaque();
gerarChuvaDeCuriosidades();
inicializarRodapeNoticias();