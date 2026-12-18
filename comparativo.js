const cnj = 'https://justica-em-numeros.cnj.jus.br/painel-estatisticas/';
const alvank = 'https://estatistica.tjac.jus.br/index.html?BI=';
const metasLocal = alvank + 'metas-indicadores';
const violenciaLocal = alvank + 'medidas-protetivas-violencia-domestica-feminicidio';
const outubro = 'Referência em 31/10/2026';
const novembro = 'Última movimentação em 30/11/2026';
const dezembro = 'Atualização em 17/12/2026';

const grupos = [
  {
    id: 'indicadores',
    titulo: 'Indicadores processuais',
    cards: [
      {
        titulo: 'Índice de Atendimento à Demanda (IAD)',
        medida: 'Processos baixados em relação aos casos novos',
        fonteLocal: alvank + 'iad',
        periodos: ['12 meses até 31/10/2026', 'Janela de 01/07/2026 a 30/06/2027. Movimentações até 17/12/2026.'],
        linhas: [
          ['Geral', '103,97%', '103,14%'],
          ['1º grau', '101,12%', '106,19%'],
          ['2º grau', '95,68%', '93,08%'],
          ['Juizado Especial', '112,09%', '109,25%'],
          ['Turma Recursal', '124,82%', '57,02%']
        ]
      },
      {
        titulo: 'Taxa de Congestionamento Líquida (TCL)',
        medida: 'Percentual de congestionamento líquido',
        fonteLocal: alvank + 'tcl',
        periodos: ['12 meses até 31/10/2026', 'Referência de 12 meses. ' + novembro + '.'],
        linhas: [
          ['Geral', '49,44%', '35,01%'],
          ['1º grau', '57,67%', '40,53%'],
          ['2º grau', '34,74%', '36,02%'],
          ['Juizado Especial', '29,39%', '18,75%'],
          ['Turma Recursal', '32,04%', '35,68%']
        ]
      },
      {
        titulo: 'Tempo Médio dos Pendentes Líquidos (TPL)',
        medida: 'Tempo médio em dias',
        fonteLocal: alvank + 'tempo-medio-pendentes-liquidos',
        periodos: [outubro, novembro],
        linhas: [
          ['Geral', '675 dias', '321,82 dias'],
          ['1º grau', '787 dias', '397,03 dias'],
          ['2º grau', '146 dias', '142,37 dias'],
          ['Juizado Especial', '238 dias', '113,17 dias'],
          ['Turma Recursal', '350 dias', '89,43 dias']
        ]
      }
    ]
  },
  {
    id: 'metas',
    titulo: 'Metas Nacionais',
    cards: [
      {
        titulo: 'Meta 1 · Julgar mais processos que os distribuídos',
        linhas: [
          ['Geral', '103,46%', '99,66%'],
          ['1º grau', '101,62%', '100,56%'],
          ['2º grau', '97,93%', '97,71%'],
          ['Juizado Especial', '113,08%', '101,86%'],
          ['Turma Recursal', '99,09%', '82,43%']
        ]
      },
      {
        titulo: 'Meta 2 · Processos mais antigos',
        recorte: 'Recorte “Processos mais antigos” no CNJ e aba “Mais Antigos” na Alvank.',
        linhas: [['Geral', '84,21%', '100,00%']]
      },
      {
        titulo: 'Meta 3 · Conciliação',
        linhas: [['Geral', '100,00%', null], ['1º grau', '100,00%', '100,00%'], ['Juizado Especial', '109,12%', '100,84%']]
      },
      {
        titulo: 'Meta 4 · Administração pública e improbidade',
        linhas: [
          ['Crimes contra a administração · Geral', '152,58%', '151,58%'],
          ['Improbidade · Geral', '98,88%', null],
          ['Crimes contra a administração · 1º grau', '152,17%', null],
          ['Crimes contra a administração · 2º grau', '153,85%', null],
          ['Crimes contra a administração · Juizado Especial', '153,85%', null],
          ['Crimes contra a administração · Turma Recursal', '153,85%', null],
          ['Improbidade · 1º grau', '98,79%', '100,00%'],
          ['Improbidade · 2º grau', '100,00%', '100,00%'],
          ['Improbidade · Turma Recursal', null, '100,00%']
        ]
      },
      {
        titulo: 'Meta 5 · Congestionamento na fase de conhecimento',
        linhas: [['Geral', '100,00%', null], ['1º grau', '100,00%', '115,43%'], ['Juizado Especial', '100,00%', '113,92%']]
      },
      {
        titulo: 'Meta 6 · Ações ambientais',
        linhas: [
          ['Geral', '162,81%', null],
          ['1º grau', '144,88%', '159,35%'],
          ['2º grau', '200,00%', '189,47%'],
          ['Juizado Especial', '173,72%', '169,86%'],
          ['Turma Recursal', '200,00%', '200,00%']
        ]
      },
      {
        titulo: 'Meta 7 · Indígenas e racismo',
        linhas: [
          ['Indígenas · Geral', '200,00%', '200,00%'],
          ['Racismo · Geral', '146,67%', '194,44%'],
          ['Indígenas · 1º grau', '200,00%', '200,00%'],
          ['Indígenas · 2º grau', null, '200,00%'],
          ['Indígenas · Juizado Especial', null, '200,00%']
        ]
      },
      {
        titulo: 'Meta 8 · Violência doméstica',
        linhas: [
          ['Geral', '109,53%', '109,64%'],
          ['1º grau', '109,39%', '109,49%'],
          ['2º grau', '111,11%', '111,11%'],
          ['Juizado Especial', '111,11%', '111,11%']
        ]
      },
      {
        titulo: 'Meta 10 · Direitos da criança e do adolescente',
        linhas: [['1º grau', '107,94%', '110,81%'], ['2º grau', '101,01%', '100,00%']]
      }
    ]
  },
  {
    id: 'violencia',
    titulo: 'Violência contra a mulher',
    cards: [
      {
        titulo: 'Violência doméstica e familiar',
        medida: 'Processos pendentes líquidos',
        recorte: 'Painel temático do DataJud e recorte de acompanhamento do prêmio no TJAC.',
        fonteLocal: violenciaLocal,
        periodos: [outubro, novembro],
        linhas: [['Geral', '3.062', '678'], ['1º grau', '2.861', '677'], ['2º grau', '196', null], ['Juizado Especial', '5', '1']]
      },
      {
        titulo: 'Feminicídio',
        medida: 'Processos pendentes líquidos',
        recorte: 'No CNJ, soma de consumados e tentados no gráfico de pendentes líquidos. Na Alvank, recorte de acompanhamento do prêmio.',
        fonteLocal: violenciaLocal,
        periodos: [outubro, novembro],
        linhas: [['Geral', '101', '24'], ['1º grau', '74', '24'], ['2º grau', '27', null]]
      }
    ]
  }
];

function elemento(tag, texto, classe) {
  const no = document.createElement(tag);
  if (texto) no.textContent = texto;
  if (classe) no.className = classe;
  return no;
}

function link(rotulo, destino) {
  const no = elemento('a', rotulo);
  no.href = destino;
  no.target = '_blank';
  no.rel = 'noopener';
  return no;
}

function fonte(rotulo, destino, periodo) {
  const no = elemento('div', '', 'source');
  no.append(link(rotulo, destino), elemento('p', periodo, 'period'));
  return no;
}

function celulaValor(valor) {
  const celula = elemento('td', valor ?? '—', valor == null ? 'sem-valor' : '');
  if (valor == null) celula.setAttribute('aria-label', 'Valor indisponível');
  return celula;
}

function tabela(card) {
  const no = elemento('table');
  const linhaTitulo = elemento('tr');
  for (const nome of ['Recorte', 'CNJ', 'Alvank']) {
    const th = elemento('th', nome);
    th.scope = 'col';
    linhaTitulo.append(th);
  }
  const cabecalho = elemento('thead');
  cabecalho.append(linhaTitulo);
  const corpo = elemento('tbody');
  for (const [rotulo, valorCnj, valorLocal] of card.linhas) {
    const total = rotulo === 'Geral' || rotulo.endsWith(' · Geral');
    const linha = elemento('tr', '', total ? 'total' : '');
    const th = elemento('th', rotulo);
    th.scope = 'row';
    linha.append(th, celulaValor(valorCnj), celulaValor(valorLocal));
    corpo.append(linha);
  }
  no.append(elemento('caption', card.medida || 'Cumprimento da meta'), cabecalho, corpo);
  return no;
}

const painel = document.querySelector('#comparativo');
for (const grupo of grupos) {
  const secao = elemento('section', '', 'group');
  secao.dataset.group = grupo.id;
  const titulo = elemento('h2', grupo.titulo);
  titulo.id = 'titulo-' + grupo.id;
  secao.setAttribute('aria-labelledby', titulo.id);
  const cards = elemento('div', '', 'cards');
  for (const card of grupo.cards) {
    const artigo = elemento('article');
    const fontes = elemento('div', '', 'sources');
    const [periodoCNJ, periodoAlvank] = card.periodos || [outubro, dezembro];
    fontes.append(fonte('CNJ / DataJud', cnj, periodoCNJ), fonte('Alvank / TJAC', card.fonteLocal || metasLocal, periodoAlvank));
    artigo.append(elemento('h3', card.titulo), fontes);
    if (card.recorte) artigo.append(elemento('p', card.recorte, 'scope'));
    artigo.append(tabela(card));
    cards.append(artigo);
  }
  secao.append(titulo, cards);
  if (grupo.id === 'violencia') {
    const medidas = elemento('aside', '', 'source-note');
    medidas.append(
      elemento('h3', 'Medidas protetivas de urgência'),
      elemento('p', 'As fontes exibem volumes com bases distintas. Consulte os painéis temáticos.'),
      link('CNJ / DataJud', cnj),
      link('Alvank / TJAC', violenciaLocal)
    );
    secao.append(medidas);
  }
  painel.append(secao);
}

const filtros = document.querySelectorAll('[data-filter]');
for (const filtro of filtros) {
  filtro.addEventListener('click', () => {
    for (const botao of filtros) botao.setAttribute('aria-pressed', String(botao === filtro));
    for (const secao of painel.children) {
      secao.hidden = filtro.dataset.filter !== 'todos' && secao.dataset.group !== filtro.dataset.filter;
    }
  });
}
