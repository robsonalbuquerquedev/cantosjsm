/** Conteúdo das dinâmicas da confraternização da JSM.
 *  Para acrescentar itens, basta incluir uma linha em qualquer lista. */

/* ---------- Música com a palavra ---------- */
export const PALAVRAS: string[] = [
    "criança", "Maria", "amor", "paz", "luz", "caminho", "mãe", "pão", "vinho", "cruz",
    "Espírito", "coração", "povo", "Senhor", "Deus", "vida", "pastor", "estrela", "mar",
    "fogo", "jovem", "Natal", "anjo", "céu", "terra", "rei", "mundo", "nome", "mão",
    "olhar", "sorriso", "rio", "noite", "manhã", "esperança", "fé", "alegria", "perdão",
    "família", "bênção", "cordeiro", "festa", "casa", "vento", "semente", "porta",
];

/** Trechos de exemplo (mostrados junto da palavra, se existirem). */
export const EXEMPLOS_PALAVRA: Record<string, string[]> = {
    criança: [
        "Como criança bem tranquila no regaço acolhedor de sua mãe",
        "Um dia criança me parou, olhou nos meus olhos a sorrir",
    ],
};

/* ---------- Quem sou eu? ---------- */
export type QuemSou = { nome: string; categoria: string; dicas: [string, string, string] };

export const QUEM_SOU: QuemSou[] = [
    { nome: "São Francisco de Assis", categoria: "Santos", dicas: ["Nasceu em Assis, na Itália", "Pregava aos pássaros e chamava os animais de irmãos", "Deixou a riqueza do pai e fundou os franciscanos"] },
    { nome: "Santa Teresinha do Menino Jesus", categoria: "Santos", dicas: ["Era uma carmelita francesa", "Morreu jovem, aos 24 anos", "Ensinou a 'pequena via' e é padroeira das missões"] },
    { nome: "São José", categoria: "Santos", dicas: ["Era carpinteiro", "Descendia do rei Davi", "Esposo de Maria e pai adotivo de Jesus"] },
    { nome: "Santa Cecília", categoria: "Santos", dicas: ["Mártir da antiga Roma", "Sua festa é em 22 de novembro", "Padroeira da música e dos cantores"] },
    { nome: "São João Paulo II", categoria: "Santos", dicas: ["Era polonês", "Chamava-se Karol Wojtyła", "Visitou o Brasil e criou as Jornadas Mundiais da Juventude"] },
    { nome: "Santo Antônio", categoria: "Santos", dicas: ["Nasceu em Lisboa", "É chamado de 'de Pádua'", "Invocado para achar objetos perdidos"] },
    { nome: "Dom Bosco", categoria: "Santos", dicas: ["Padre italiano de Turim", "Fundou os salesianos", "Dedicou a vida aos jovens"] },
    { nome: "Padre Pio", categoria: "Santos", dicas: ["Frade capuchinho italiano", "De Pietrelcina", "Ficou conhecido pelos estigmas e pelas confissões"] },
    { nome: "Santa Dulce dos Pobres", categoria: "Santos", dicas: ["Brasileira, de Salvador", "Conhecida como 'Anjo Bom da Bahia'", "Canonizada em 2019"] },
    { nome: "Madre Teresa de Calcutá", categoria: "Santos", dicas: ["Nasceu na Albânia", "Serviu os mais pobres na Índia", "Fundou as Missionárias da Caridade"] },
    { nome: "São Carlo Acutis", categoria: "Santos", dicas: ["Jovem italiano", "Usava a internet para evangelizar", "Fez uma exposição sobre milagres eucarísticos"] },
    { nome: "São Miguel Arcanjo", categoria: "Santos", dicas: ["É um anjo", "Seu nome pergunta: 'Quem como Deus?'", "Combateu o dragão no Apocalipse"] },
    { nome: "Nossa Senhora Aparecida", categoria: "Maria", dicas: ["Imagem encontrada em um rio em 1717", "Foi pescada por três homens", "Padroeira do Brasil"] },
    { nome: "Moisés", categoria: "Bíblia", dicas: ["Foi salvo das águas quando bebê", "Viu uma sarça ardente", "Conduziu o povo pelo deserto e recebeu os mandamentos"] },
    { nome: "Davi", categoria: "Bíblia", dicas: ["Foi pastor de ovelhas", "Tocava harpa e compôs salmos", "Venceu um gigante com uma funda"] },
    { nome: "Noé", categoria: "Bíblia", dicas: ["Recebeu uma ordem de Deus para construir algo enorme", "Reuniu animais de dois em dois", "Viu um arco-íris depois do dilúvio"] },
    { nome: "Zaqueu", categoria: "Bíblia", dicas: ["Era baixinho", "Chefe dos cobradores de impostos em Jericó", "Subiu numa árvore para ver Jesus"] },
    { nome: "Jonas", categoria: "Bíblia", dicas: ["Fugiu de uma missão em um navio", "Passou três dias no ventre de um grande peixe", "Pregou a conversão em Nínive"] },
    { nome: "José do Egito", categoria: "Bíblia", dicas: ["Tinha uma túnica colorida", "Foi vendido pelos irmãos", "Interpretava sonhos e governou o Egito"] },
    { nome: "Daniel", categoria: "Bíblia", dicas: ["Foi levado para a Babilônia", "Interpretava sonhos do rei", "Passou a noite numa cova de leões"] },
    { nome: "São Pedro", categoria: "Bíblia", dicas: ["Era pescador", "Negou Jesus três vezes", "Recebeu as chaves do Reino e foi o primeiro papa"] },
    { nome: "São Paulo", categoria: "Bíblia", dicas: ["Antes se chamava Saulo", "Caiu do cavalo no caminho de Damasco", "Escreveu várias cartas do Novo Testamento"] },
    { nome: "João Batista", categoria: "Bíblia", dicas: ["Vivia no deserto, vestido de pelos de camelo", "Comia gafanhotos e mel silvestre", "Batizou Jesus no rio Jordão"] },
    { nome: "Isabel", categoria: "Bíblia", dicas: ["Era prima de Maria", "Já idosa, esperava um filho", "Mãe de João Batista"] },
    { nome: "Maria Madalena", categoria: "Bíblia", dicas: ["Seguia Jesus", "Esteve ao pé da cruz", "Foi a primeira a ver o Ressuscitado"] },
    { nome: "Salomão", categoria: "Bíblia", dicas: ["Filho de Davi", "Pediu a Deus sabedoria", "Construiu o Templo de Jerusalém"] },
    { nome: "Círio Pascal", categoria: "Objetos da liturgia", dicas: ["Fica aceso nos tempos pascais", "Leva uma cruz, o alfa e o ômega", "É abençoado na Vigília Pascal"] },
    { nome: "Cálice", categoria: "Objetos da liturgia", dicas: ["Está sobre o altar", "Costuma ser de metal precioso", "Contém o vinho que se torna o Sangue de Cristo"] },
    { nome: "Turíbulo", categoria: "Objetos da liturgia", dicas: ["Fica pendurado em correntes", "É balançado por um ministro", "Solta fumaça perfumada"] },
    { nome: "Ambão", categoria: "Objetos da liturgia", dicas: ["Fica no presbitério", "É onde se proclama a Palavra", "Dele se lê o Evangelho e o Salmo"] },
    { nome: "Sacrário", categoria: "Objetos da liturgia", dicas: ["Tem uma lamparina acesa ao lado", "Guarda as hóstias consagradas", "Fica perto do altar ou em capela própria"] },
    { nome: "Pia batismal", categoria: "Objetos da liturgia", dicas: ["Contém água", "Lembra o início da vida cristã", "É onde se batizam os cristãos"] },
    { nome: "Terço", categoria: "Objetos da liturgia", dicas: ["Tem contas", "Acompanha a oração de Ave-Marias", "Medita os mistérios da vida de Cristo"] },
    { nome: "Estola", categoria: "Objetos da liturgia", dicas: ["É uma faixa de tecido", "Fica sobre os ombros do ministro ordenado", "Muda de cor conforme o tempo litúrgico"] },
];

/* ---------- Mímica ---------- */
export type ItemCategoria = { texto: string; categoria: string };
export const MIMICA: ItemCategoria[] = [
    ...["Davi e Golias", "Noé e a arca", "A multiplicação dos pães", "Jesus acalma a tempestade", "Zaqueu no sicômoro", "Jonas e o grande peixe", "A Última Ceia", "Daniel na cova dos leões", "Moisés e o mar Vermelho", "O filho pródigo", "O bom samaritano", "Pedro andando sobre as águas", "O anjo anuncia a Maria", "A fuga para o Egito"].map((texto) => ({ texto, categoria: "Bíblia" })),
    ...["Missa", "Procissão", "Batizado", "Rezar o terço", "Ensaio do coral", "Tocar violão no ensaio", "Via-Sacra", "Adoração ao Santíssimo", "Abraço da paz", "Quermesse", "Carregar o andor", "Coroação de Nossa Senhora"].map((texto) => ({ texto, categoria: "Vida da Igreja" })),
];

/* ---------- Cantarole (só cantarolar, sem letra) ---------- */
export const CANTAROLE: string[] = [
    "Noite Feliz", "Ave Maria", "Segura na Mão de Deus", "Maria de Nazaré", "Pescador de Homens",
    "Salve Rainha", "Santo, Santo, Santo", "Cordeiro de Deus", "Vem, Espírito Santo", "Parabéns pra você",
    "Queremos Deus", "Aleluia", "Hosana", "Pai Nosso cantado", "Glória a Deus nas alturas",
    "Bendito e louvado seja", "Povo de Deus", "Quão grande és Tu", "Imaculada Maria de Deus",
];

/* ---------- Palavra proibida ---------- */
export type Tabu = { alvo: string; proibidas: string[] };
export const TABU: Tabu[] = [
    { alvo: "Terço", proibidas: ["Maria", "rezar", "contas", "Ave"] },
    { alvo: "Padre", proibidas: ["Missa", "altar", "igreja", "confessar"] },
    { alvo: "Natal", proibidas: ["Jesus", "presépio", "dezembro", "presente"] },
    { alvo: "Violão", proibidas: ["cordas", "tocar", "música", "instrumento"] },
    { alvo: "Batismo", proibidas: ["água", "bebê", "padrinho", "sacramento"] },
    { alvo: "Quaresma", proibidas: ["quarenta", "jejum", "cinzas", "Páscoa"] },
    { alvo: "Bíblia", proibidas: ["livro", "Palavra", "Evangelho", "ler"] },
    { alvo: "Hóstia", proibidas: ["comunhão", "pão", "Corpo", "Missa"] },
    { alvo: "Procissão", proibidas: ["andar", "rua", "santo", "andor"] },
    { alvo: "Anjo", proibidas: ["asas", "céu", "guarda", "Gabriel"] },
    { alvo: "Cruz", proibidas: ["Jesus", "madeira", "sinal", "sexta"] },
    { alvo: "Vela", proibidas: ["fogo", "acender", "cera", "luz"] },
    { alvo: "Coral", proibidas: ["cantar", "vozes", "música", "regente"] },
    { alvo: "Aleluia", proibidas: ["cantar", "Evangelho", "louvor", "Quaresma"] },
    { alvo: "Peregrinação", proibidas: ["caminhar", "santuário", "viagem", "romaria"] },
    { alvo: "Juventude", proibidas: ["jovem", "idade", "grupo", "JSM"] },
];

/* ---------- Quiz ---------- */
export type Pergunta = { pergunta: string; opcoes: string[]; certa: number; nota?: string };
export const QUIZ: Pergunta[] = [
    { pergunta: "Quantos livros tem a Bíblia católica?", opcoes: ["66", "73", "72", "80"], certa: 1, nota: "46 do Antigo Testamento e 27 do Novo." },
    { pergunta: "Qual é a cor litúrgica do Advento?", opcoes: ["Verde", "Vermelho", "Roxo", "Branco"], certa: 2 },
    { pergunta: "Quem batizou Jesus no rio Jordão?", opcoes: ["Pedro", "João Batista", "Paulo", "Zacarias"], certa: 1 },
    { pergunta: "Quantos grupos de mistérios tem o Rosário hoje?", opcoes: ["2", "3", "4", "5"], certa: 2, nota: "Gozosos, luminosos, dolorosos e gloriosos." },
    { pergunta: "Qual foi o primeiro milagre de Jesus, segundo o Evangelho de João?", opcoes: ["Multiplicação dos pães", "Cura de um cego", "Água em vinho, em Caná", "Ressurreição de Lázaro"], certa: 2 },
    { pergunta: "Quem é a padroeira do Brasil?", opcoes: ["Nossa Senhora de Fátima", "Nossa Senhora Aparecida", "Nossa Senhora de Nazaré", "Nossa Senhora do Carmo"], certa: 1 },
    { pergunta: "Quem negou Jesus três vezes?", opcoes: ["Judas", "Tomé", "Pedro", "João"], certa: 2 },
    { pergunta: "Qual é a cor litúrgica de Pentecostes?", opcoes: ["Vermelho", "Roxo", "Verde", "Azul"], certa: 0 },
    { pergunta: "Quantos dias dura a Quaresma?", opcoes: ["30", "40", "50", "7"], certa: 1, nota: "Sem contar os domingos, no número tradicional de 40 dias." },
    { pergunta: "Qual é o último livro da Bíblia?", opcoes: ["Atos dos Apóstolos", "Hebreus", "Apocalipse", "Judas"], certa: 2 },
    { pergunta: "Qual é o primeiro livro da Bíblia?", opcoes: ["Êxodo", "Gênesis", "Salmos", "Mateus"], certa: 1 },
    { pergunta: "Quantos são os sacramentos da Igreja?", opcoes: ["5", "6", "7", "12"], certa: 2 },
    { pergunta: "Quem é a padroeira da música?", opcoes: ["Santa Cecília", "Santa Luzia", "Santa Clara", "Santa Rita"], certa: 0, nota: "Festa em 22 de novembro." },
    { pergunta: "Quem escreveu a maior parte das cartas do Novo Testamento?", opcoes: ["Pedro", "João", "Paulo", "Tiago"], certa: 2 },
    { pergunta: "Em qual cidade Jesus nasceu?", opcoes: ["Nazaré", "Belém", "Jerusalém", "Cafarnaum"], certa: 1 },
    { pergunta: "Quantas semanas tem o Advento?", opcoes: ["2", "3", "4", "6"], certa: 2 },
    { pergunta: "Qual anjo anunciou a Maria que ela seria mãe de Jesus?", opcoes: ["Miguel", "Rafael", "Gabriel", "Uriel"], certa: 2 },
    { pergunta: "Quem era o pai de João Batista?", opcoes: ["Zacarias", "José", "Joaquim", "Simeão"], certa: 0 },
    { pergunta: "Qual santo é conhecido como protetor dos animais e da natureza?", opcoes: ["Santo Antônio", "São Francisco de Assis", "São Bento", "São José"], certa: 1 },
    { pergunta: "Verdadeiro ou falso: o Glória é omitido nos domingos da Quaresma.", opcoes: ["Verdadeiro", "Falso"], certa: 0 },
    { pergunta: "Verdadeiro ou falso: o Aleluia é cantado normalmente na Quaresma.", opcoes: ["Verdadeiro", "Falso"], certa: 1, nota: "Na Quaresma, canta-se outra aclamação antes do Evangelho." },
    { pergunta: "Quem foi o primeiro papa?", opcoes: ["São Paulo", "São Pedro", "Santo André", "São João"], certa: 1 },
    { pergunta: "Quantas pessoas formam a Santíssima Trindade?", opcoes: ["2", "3", "4", "12"], certa: 1 },
    { pergunta: "Em que monte Moisés recebeu os Dez Mandamentos?", opcoes: ["Sinai", "Tabor", "Carmelo", "das Oliveiras"], certa: 0 },
    { pergunta: "Qual é a cor litúrgica do Tempo Comum?", opcoes: ["Verde", "Branco", "Roxo", "Vermelho"], certa: 0 },
    { pergunta: "Quais são os sacramentos da iniciação cristã?", opcoes: ["Batismo, Crisma e Eucaristia", "Batismo, Confissão e Matrimônio", "Crisma, Ordem e Unção", "Eucaristia, Confissão e Ordem"], certa: 0 },
    { pergunta: "Quantos eram os apóstolos de Jesus?", opcoes: ["7", "10", "12", "72"], certa: 2 },
];

/* ---------- Desafios ---------- */
export const DESAFIOS: string[] = [
    "Todos cantam juntos o refrão de um canto de Natal, mesmo estando fora de época.",
    "Uma pessoa escolhe um canto e o grupo canta só o refrão, em coro.",
    "Façam em grupo a estátua da cena do Presépio, sem falar nada.",
    "Cantem 'Parabéns' para o aniversariante mais próximo, em três vozes.",
    "Digam, em roda, uma qualidade de quem está à sua esquerda.",
    "Em dupla: um canta um trecho e o outro continua do ponto onde parou.",
    "Rezem juntos uma Ave-Maria, em voz alta.",
    "Cada pessoa diz o canto que mais marcou sua caminhada na JSM.",
    "Contem um 'perrengue' de ensaio ou de encontro que hoje dá risada.",
    "O grupo canta um canto mariano; quem errar a letra paga uma prenda.",
    "Escolham o 'melhor desafinado' do ano e façam a pessoa cantar um verso.",
    "Em roda: cada um diz uma palavra de gratidão pela JSM.",
    "Formem um coro e cantem 'Aleluia' como se fosse a abertura de uma grande festa.",
    "Imitem, em grupo, um regente de coral exigente.",
    "Digam três nomes de santos em 10 segundos. Quem falhar, canta um verso.",
    "Cada um conta qual foi a primeira música que tocou ou cantou na JSM.",
    "Cantem um canto devagar, 'câmera lenta', e o grupo tenta adivinhar qual é.",
    "Escolham alguém para fazer um brinde à JSM.",
];
