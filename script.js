const curiosidades = [
    "Origem do nome: Abel tirou a letra 'e' de 'The Weekend' para evitar problemas de direitos autorais com uma banda canadense que já tinha esse nome.",
    "Recorde histórico: 'Blinding Lights' foi a primeira música da história do Spotify a ultrapassar 4 bilhões de reproduções.",
    "Super Bowl: Em 2021, ele investiu 7 milhões de dólares do próprio bolso para produzir o show do intervalo do Super Bowl LV.",
    "Símbolo XO: A sigla 'XO' usada pelo artista e seus fãs representa 'X' (beijo) e 'O' (abraço), marca registrada de sua gravadora.",
    "Cinema: Foi indicado ao Oscar de Melhor Canção Original pela música 'Earned It', trilha sonora de Cinquenta Tons de Cinza."
];

let indiceAtual = 0;

function proximaCuriosidade() {
    const paragrafo = document.getElementById("texto-curiosidade");
    paragrafo.textContent = curiosidades[indiceAtual];
    
    indiceAtual = (indiceAtual + 1) % curiosidades.length;
}