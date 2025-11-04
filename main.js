const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");


const perguntas = [
    {
        enunciado: "Quando você está aprendendo algo novo, o que mais te ajuda?",
        alternativas: [
            {
                texto: "Ver imagens, esquemas, gráficos ou mapas.",
                afirmacao: [
                    "Você aprende melhor quando consegue visualizar as informações em diagramas e imagens.",
                    "Você compreende mais facilmente quando o conteúdo é apresentado de forma visual e organizada.",
                    "Você tende a lembrar melhor de cores, formas e posições em vez de palavras faladas."
                ]
            },
            {
                texto: "Ouvir explicações e conversar sobre o assunto.",
                afirmacao: [
                    "Você valoriza ouvir boas explicações e trocar ideias para consolidar o conhecimento.",
                    "Você aprende melhor quando escuta e participa de discussões sobre o tema.",
                    "Você se recorda com mais facilidade do que foi dito em vez do que foi mostrado."
                ]
            }
        ]
    },
    {
        enunciado: "Na hora de revisar o conteúdo para uma prova, o que você prefere?",
        alternativas: [
            {
                texto: "Refazer exercícios e colocar a mão na massa.",
                afirmacao: [
                    "Você consolida o conhecimento praticando e experimentando na prática.",
                    "Você aprende melhor quando aplica o que estudou em situações reais ou simuladas.",
                    "Você sente que realmente domina o conteúdo quando consegue resolver problemas por conta própria."
                ]
            },
            {
                texto: "Revisar resumos, mapas mentais ou anotações.",
                afirmacao: [
                    "Você organiza os conteúdos em resumos e isso torna a revisão mais eficiente.",
                    "Você gosta de revisar informações de forma estruturada e visual para fixar melhor o conteúdo.",
                    "Você sente segurança ao revisar o material que preparou, pois isso ajuda a reforçar o que já aprendeu."
                ]
            }
        ]
    },
    {
        enunciado: "Quando o professor explica um conteúdo difícil, o que te ajuda mais?",
        alternativas: [
            {
                texto: "Que ele faça exemplos passo a passo na lousa.",
                afirmacao: [
                    "Você aprende melhor acompanhando processos organizados e exemplos práticos.",
                    "Você compreende com mais facilidade quando vê o raciocínio sendo construído de forma visual e sequencial.",
                    "Você se sente mais confiante ao entender cada etapa da explicação e ver como o resultado é alcançado."
                ]
            },
            {
                texto: "Que ele conte histórias, dê comparações ou faça analogias.",
                afirmacao: [
                    "Você conecta melhor os conteúdos quando eles estão ligados a situações cotidianas.",
                    "Você entende com mais clareza quando o professor usa exemplos que fazem sentido no seu dia a dia.",
                    "Você memoriza melhor quando o conteúdo é apresentado de forma envolvente e com significado pessoal."
                ]
            }
        ]
    },
    {
        enunciado: "Se precisa estudar sozinho em casa, qual estratégia escolhe?",
        alternativas: [
            {
                texto: "Assistir videoaulas ou buscar podcasts sobre o tema.",
                afirmacao: [
                    "Você aproveita recursos digitais para aprender com mais dinamismo.",
                    "Você se envolve mais quando pode ouvir explicações e acompanhar exemplos visuais.",
                    "Você aprende melhor quando o estudo tem ritmo, voz e imagens que ajudam a manter o foco."
                ]
            },
            {
                texto: "Escrever resumos e fazer listas de exercícios.",
                afirmacao: [
                    "Você prefere organizar o conteúdo por conta própria para fixar melhor.",
                    "Você sente que compreende mais quando escreve, revisa e pratica o que estudou.",
                    "Você valoriza o estudo ativo, transformando o conteúdo em algo que você mesmo produz."
                ]
            }
        ]
    },
    {
        enunciado: "Em um trabalho em grupo, qual papel você assume naturalmente?",
        alternativas: [
            {
                texto: "A pessoa que organiza e escreve as ideias de todos.",
                afirmacao: [
                    "Você tem perfil organizado e gosta de estruturar as ideias do grupo.",
                    "Você se destaca por transformar as discussões em algo concreto e bem planejado.",
                    "Você prefere manter tudo claro e registrado para que o grupo não perca o foco."
                ]
            },
            {
                texto: "A pessoa que explica oralmente e motiva os colegas.",
                afirmacao: [
                    "Você gosta de comunicar as ideias e ajudar os colegas a compreenderem melhor.",
                    "Você tem facilidade em expressar-se e tornar o trabalho mais dinâmico e envolvente.",
                    "Você inspira os outros e contribui para manter o grupo motivado e unido."
                ]
            }
        ]
    },

];

let atual = 0;
let perguntaAtual;
let historiaFinal = " ";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }

    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = " ";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener('click', () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Se fosse possível...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = " ";
}

mostraPergunta();                                                    
