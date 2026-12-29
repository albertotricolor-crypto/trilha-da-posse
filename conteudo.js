// Trilha da Posse — conteúdo original (clean-room), fatos públicos.
// Estruturas: BANCAS (perfil das organizadoras), LICOES (preencher lacuna)
// e MAPAS (prioridades por concurso). Pesos são prioridade de estudo (1–5),
// não pesos oficiais de edital — confira sempre o edital vigente.

const BANCAS = {
  FGV: {
    nome: "FGV — Fundação Getulio Vargas",
    perfil:
      "Questões longas e contextualizadas, com enunciado em forma de situação-problema e alternativas muito próximas entre si. Cobra interpretação e aplicação da norma ao caso concreto, mais do que memorização literal. Em geral usa 5 alternativas (A–E), mas o formato exato vem do edital.",
    estrategia: [
      "Leia primeiro o comando da questão (o que ela pede) e só depois o texto longo; sublinhe dados, prazos e sujeitos.",
      "Treine com provas anteriores da própria FGV: o estilo de distrator se repete e o tempo por questão precisa ser cronometrado.",
      "Em Direito, domine a letra da lei e depois resolva casos: a banca troca um detalhe do fato para mudar a resposta.",
      "Reserve os últimos minutos para revisar questões marcadas; não gaste mais de 3 minutos numa única questão objetiva.",
    ],
    armadilhas: [
      "Alternativas corretas no conteúdo, mas que não respondem ao comando (ex.: pede a exceção e a alternativa traz a regra).",
      "Troca sutil de palavras como 'poderá' por 'deverá', 'salvo' por 'inclusive' e prazos parecidos (30/60/90 dias).",
      "Casos práticos com nomes e datas irrelevantes para cansar e esconder o ponto jurídico testado.",
      "Duas alternativas quase idênticas diferindo por um advérbio ('sempre', 'nunca', 'apenas').",
    ],
  },
  Cebraspe: {
    nome: "Cebraspe (antigo Cespe/UnB)",
    perfil:
      "Famosa pelo item CERTO/ERRADO em muitos concursos, em que uma resposta errada pode anular uma certa (a regra exata consta do edital). Também aplica provas de múltipla escolha. Os itens são afirmações curtas e densas: uma palavra errada torna tudo errado.",
    estrategia: [
      "Se houver penalidade por erro, só marque o item quando tiver convicção razoável; deixar em branco pode valer mais que chutar.",
      "Leia cada item como uma afirmação a julgar: procure o termo absoluto ('sempre', 'jamais', 'todo') e desconfie dele.",
      "Estude a lei seca artigo por artigo: o Cebraspe costuma parafrasear o texto legal trocando um requisito.",
      "Monte um caderno de erros por tema; a banca repete os mesmos pontos de cobrança em concursos diferentes.",
    ],
    armadilhas: [
      "Item 90% correto com um único detalhe trocado (órgão competente, prazo, quórum ou exceção).",
      "Inversão de sujeito e objeto: quem fiscaliza vira fiscalizado na frase.",
      "Uso de termos absolutos em regras que admitem exceção legal.",
      "Confusão entre institutos vizinhos (dispensa x inexigibilidade, anulação x revogação, desconcentração x descentralização).",
    ],
  },
  Cesgranrio: {
    nome: "Cesgranrio — Fundação Cesgranrio",
    perfil:
      "Questões objetivas geralmente de múltipla escolha (5 alternativas), com enunciados mais diretos que os da FGV e forte presença em concursos bancários e de estatais (ex.: Banco do Brasil, Caixa, Petrobras). Cobra bastante conteúdo programático literal e, em Língua Portuguesa, gramática aplicada a textos.",
    estrategia: [
      "Cubra todo o edital: a Cesgranrio distribui questões por quase todos os tópicos, sem concentrar só nos temas 'famosos'.",
      "Em Matemática Financeira e conhecimentos bancários, treine velocidade de cálculo e fórmulas básicas até automatizar.",
      "Em Português, revise gramática normativa (regência, crase, concordância, pontuação) com questões da própria banca.",
      "Faça simulados no tempo real da prova: a quantidade de questões costuma exigir ritmo constante, sem travar.",
    ],
    armadilhas: [
      "Alternativas com valores numéricos próximos, fruto de erro comum de cálculo (juros simples x compostos, taxa nominal x efetiva).",
      "Perguntas literais sobre produtos e serviços bancários com um detalhe trocado (prazo, garantia, público-alvo).",
      "Textos de Português com perguntas de interpretação cuja resposta está num trecho específico, não na ideia geral.",
      "Tópicos 'menores' do edital (ética, atualidades, informática básica) que valem pontos decisivos na classificação.",
    ],
  },
};

const LICOES = [
  // ---------- Direito Constitucional (CF/1988) ----------
  {
    area: "Direito Constitucional",
    titulo: "Princípios da Administração (art. 37)",
    texto:
      "Segundo o art. 37 da Constituição Federal, a Administração Pública obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e ___.",
    resposta: "eficiência",
    aceitas: ["eficiência", "eficiencia"],
    explicacao:
      "O mnemônico é LIMPE. A eficiência foi incluída pela Emenda Constitucional nº 19/1998, ligada à reforma administrativa.",
  },
  {
    area: "Direito Constitucional",
    titulo: "Cláusulas pétreas (art. 60, §4º)",
    texto:
      "Não será objeto de deliberação a proposta de emenda tendente a abolir a forma federativa de Estado, o voto direto, secreto, universal e periódico, a separação dos Poderes e os ___ e garantias individuais.",
    resposta: "direitos",
    aceitas: ["direitos"],
    explicacao:
      "São as quatro cláusulas pétreas do art. 60, §4º, da CF: federação, voto, separação de Poderes e direitos e garantias individuais.",
  },
  {
    area: "Direito Constitucional",
    titulo: "Validade do concurso público (art. 37, III)",
    texto:
      "O prazo de validade do concurso público será de até ___ anos, prorrogável uma vez, por igual período.",
    resposta: "dois",
    aceitas: ["dois", "2"],
    explicacao:
      "Art. 37, III, da CF: até 2 anos, prorrogável uma única vez por igual período. Durante a validade, o aprovado tem prioridade sobre novos concursados (inciso IV).",
  },
  {
    area: "Direito Constitucional",
    titulo: "Responsabilidade civil do Estado (art. 37, §6º)",
    texto:
      "As pessoas jurídicas de direito público respondem pelos danos que seus agentes causarem a terceiros, de forma ___ , assegurado o direito de regresso contra o agente em caso de dolo ou culpa.",
    resposta: "objetiva",
    aceitas: ["objetiva"],
    explicacao:
      "É a responsabilidade objetiva, fundada na teoria do risco administrativo: dispensa provar culpa do Estado, mas exige conduta, dano e nexo causal.",
  },

  // ---------- Direito Administrativo ----------
  {
    area: "Direito Administrativo",
    titulo: "Autotutela (Súmula 473 do STF)",
    texto:
      "Pelo princípio da autotutela, a Administração pode anular seus atos ilegais e ___ os atos inconvenientes ou inoportunos, respeitados os direitos adquiridos.",
    resposta: "revogar",
    aceitas: ["revogar"],
    explicacao:
      "Anulação atinge ato ilegal (efeitos, em regra, retroativos); revogação atinge ato legal, mas inconveniente (efeitos prospectivos). Súmula 473 do STF.",
  },
  {
    area: "Direito Administrativo",
    titulo: "Modalidades de licitação (Lei nº 14.133/2021)",
    texto:
      "São modalidades de licitação na Lei nº 14.133/2021: pregão, concorrência, concurso, leilão e ___ competitivo.",
    resposta: "diálogo",
    aceitas: ["diálogo", "dialogo"],
    explicacao:
      "O diálogo competitivo é a novidade da nova Lei de Licitações, voltado a contratações complexas em que a Administração dialoga com licitantes para definir a solução.",
  },
  {
    area: "Direito Administrativo",
    titulo: "Inexigibilidade de licitação",
    texto:
      "Quando a competição é inviável — por exemplo, fornecedor exclusivo ou serviço técnico singular de profissional notoriamente especializado — ocorre a ___ de licitação.",
    resposta: "inexigibilidade",
    aceitas: ["inexigibilidade"],
    explicacao:
      "Não confunda: na dispensa a competição é possível, mas a lei autoriza não licitar; na inexigibilidade (art. 74 da Lei nº 14.133/2021), a competição é inviável.",
  },
  {
    area: "Direito Administrativo",
    titulo: "Atributos do ato administrativo",
    texto:
      "A presunção de legitimidade, a imperatividade e a ___ são atributos clássicos do ato administrativo, esta última permitindo à Administração executar o ato sem ordem judicial prévia, nos casos previstos em lei.",
    resposta: "autoexecutoriedade",
    aceitas: ["autoexecutoriedade"],
    explicacao:
      "Exemplo típico: apreensão de mercadoria irregular pela fiscalização. Nem todo ato é autoexecutório — depende de previsão legal ou urgência.",
  },

  // ---------- LGPD (Lei nº 13.709/2018) ----------
  {
    area: "LGPD",
    titulo: "Dados pessoais sensíveis (art. 5º, II)",
    texto:
      "Origem racial ou étnica, convicção religiosa, opinião política, dado referente à saúde ou à vida sexual e dado genético ou biométrico são exemplos de dados pessoais ___.",
    resposta: "sensíveis",
    aceitas: ["sensíveis", "sensiveis", "sensível", "sensivel"],
    explicacao:
      "Dados sensíveis têm regime mais rigoroso: o tratamento depende das hipóteses do art. 11 da LGPD, como consentimento específico e destacado.",
  },
  {
    area: "LGPD",
    titulo: "Autoridade Nacional (ANPD)",
    texto:
      "A autoridade responsável por zelar pela proteção de dados pessoais e fiscalizar o cumprimento da LGPD é a ___, autarquia de natureza especial vinculada à Presidência da República.",
    resposta: "ANPD",
    aceitas: ["anpd", "autoridade nacional de proteção de dados", "autoridade nacional de protecao de dados"],
    explicacao:
      "A ANPD foi criada pela Lei nº 13.853/2019 e transformada em autarquia de natureza especial pela Lei nº 14.460/2022.",
  },
  {
    area: "LGPD",
    titulo: "Encarregado pelo tratamento de dados (art. 41)",
    texto:
      "O controlador deve indicar um ___ pelo tratamento de dados pessoais, conhecido pela sigla em inglês DPO, que atua como canal de comunicação com titulares e com a ANPD.",
    resposta: "encarregado",
    aceitas: ["encarregado"],
    explicacao:
      "Art. 41 da LGPD. A ANPD pode dispensar a indicação para agentes de pequeno porte, conforme regulamentação própria.",
  },
  {
    area: "LGPD",
    titulo: "Sanção de multa (art. 52)",
    texto:
      "A multa administrativa da LGPD pode chegar a 2% do faturamento da pessoa jurídica no Brasil, limitada a R$ ___ milhões por infração.",
    resposta: "50",
    aceitas: ["50", "cinquenta"],
    explicacao:
      "Art. 52, II, da LGPD: até 2% do faturamento, com teto de R$ 50 milhões por infração. Há ainda advertência, bloqueio e eliminação de dados, entre outras sanções.",
  },

  // ---------- Sistema Financeiro / Bancário ----------
  {
    area: "Conhecimentos Bancários",
    titulo: "Objetivo fundamental do Banco Central",
    texto:
      "Conforme a Lei Complementar nº 179/2021, o objetivo fundamental do Banco Central do Brasil é assegurar a estabilidade de ___.",
    resposta: "preços",
    aceitas: ["preços", "precos", "preço", "preco"],
    explicacao:
      "A LC nº 179/2021 conferiu autonomia ao BCB. Sem prejuízo do objetivo fundamental, ele também zela pela estabilidade e eficiência do sistema financeiro.",
  },
  {
    area: "Conhecimentos Bancários",
    titulo: "Meta de inflação x taxa Selic",
    texto:
      "A meta de inflação é definida pelo Conselho Monetário Nacional, enquanto a taxa Selic é definida pelo ___, órgão do Banco Central.",
    resposta: "Copom",
    aceitas: ["copom", "comitê de política monetária", "comite de politica monetaria"],
    explicacao:
      "O CMN fixa a meta de inflação; o Copom (Comitê de Política Monetária do BCB) define a meta da taxa Selic para cumpri-la.",
  },
  {
    area: "Conhecimentos Bancários",
    titulo: "Pix",
    texto:
      "Lançado pelo Banco Central em 2020, o ___ é o sistema de pagamentos instantâneos que permite transferências em segundos, a qualquer hora, todos os dias.",
    resposta: "Pix",
    aceitas: ["pix"],
    explicacao:
      "O Pix funciona 24/7, com chaves (CPF, e-mail, telefone ou chave aleatória) e liquidação em tempo real pelo SPI, operado pelo BCB.",
  },
  {
    area: "Conhecimentos Bancários",
    titulo: "Cobertura do FGC",
    texto:
      "O Fundo Garantidor de Créditos cobre depósitos e aplicações até R$ ___ mil por CPF e por instituição ou conglomerado financeiro.",
    resposta: "250",
    aceitas: ["250", "duzentos e cinquenta"],
    explicacao:
      "Cobertura ordinária de até R$ 250 mil por CPF/CNPJ e por conglomerado, com teto global de R$ 1 milhão a cada período de 4 anos.",
  },

  // ---------- Língua Portuguesa ----------
  {
    area: "Língua Portuguesa",
    titulo: "Uso da crase",
    texto:
      "Complete com 'a' ou 'à': 'O candidato entregou o documento ___ fiscal da sala.'",
    resposta: "à",
    aceitas: ["à"],
    explicacao:
      "Há crase porque se fundem a preposição 'a' (entregar algo a alguém) e o artigo definido feminino 'a' (a fiscal): entregou à fiscal.",
  },
  {
    area: "Língua Portuguesa",
    titulo: "Os porquês",
    texto:
      "Complete com a forma correta do porquê: 'Ele não passou no concurso ___ não leu o edital inteiro.'",
    resposta: "porque",
    aceitas: ["porque"],
    explicacao:
      "Resumo: 'porque' = explicação/causa; 'por que' = pergunta (por qual motivo); 'por quê' = fim de frase; 'o porquê' = substantivo (o motivo).",
  },
  {
    area: "Língua Portuguesa",
    titulo: "Concordância verbal",
    texto:
      "Complete com 'havia' ou 'haviam': 'Na sala de prova, ___ muitos candidatos aguardando o início.'",
    resposta: "havia",
    aceitas: ["havia"],
    explicacao:
      "O verbo 'haver' com sentido de 'existir' é impessoal: fica na 3ª pessoa do singular ('havia muitos candidatos'). O mesmo vale para 'faz dois anos'.",
  },
  {
    area: "Língua Portuguesa",
    titulo: "Regência do verbo assistir",
    texto:
      "Complete com 'ao' ou 'o': 'O candidato assistiu ___ gabarito comentado da prova.'",
    resposta: "ao",
    aceitas: ["ao"],
    explicacao:
      "'Assistir' no sentido de presenciar é transitivo indireto: assistir a algo ('assistiu ao gabarito'). Sem preposição, significa ajudar/socorrer ('assistiu o paciente').",
  },

  // ---------- Raciocínio Lógico ----------
  {
    area: "Raciocínio Lógico",
    titulo: "Negação do 'todo'",
    texto:
      "A negação de 'Todo aprovado estudou lógica' é: '___ aprovado não estudou lógica.'",
    resposta: "algum",
    aceitas: ["algum", "pelo menos um", "existe um"],
    explicacao:
      "Negar 'todo A é B' é afirmar que existe pelo menos um A que não é B: 'algum aprovado não estudou lógica'. Nunca é 'nenhum'.",
  },
  {
    area: "Raciocínio Lógico",
    titulo: "Negação da condicional",
    texto:
      "A negação de 'Se estudo, então passo' é: 'Estudo ___ não passo.'",
    resposta: "e",
    aceitas: ["e"],
    explicacao:
      "A negação de p → q é p ∧ ¬q (mantém a primeira, nega a segunda e troca o 'se... então' por 'e'). Não existe condicional na negação.",
  },
  {
    area: "Raciocínio Lógico",
    titulo: "Contrapositiva",
    texto:
      "A proposição 'Se chove, a rua molha' é logicamente equivalente a: 'Se a rua não molha, então não ___.'",
    resposta: "chove",
    aceitas: ["chove"],
    explicacao:
      "É a contrapositiva: p → q equivale a ¬q → ¬p. Já a recíproca (q → p) e a inversa (¬p → ¬q) não são equivalentes à original.",
  },
  {
    area: "Raciocínio Lógico",
    titulo: "Probabilidade básica",
    texto:
      "Numa urna com 3 bolas vermelhas e 2 azuis, a probabilidade de sortear uma bola azul é de ___%.",
    resposta: "40",
    aceitas: ["40", "quarenta"],
    explicacao:
      "Casos favoráveis ÷ casos possíveis: 2 ÷ 5 = 0,4 = 40%.",
  },
];

const MAPAS = {
  "bacen-tecnico": [
    { tema: "Sistema Financeiro Nacional e Banco Central", peso: 5, dica: "Domine as atribuições do BCB (LC nº 179/2021), do CMN e dos demais reguladores; é o coração da prova específica." },
    { tema: "Direito Administrativo", peso: 5, dica: "Atos, poderes, licitações (Lei nº 14.133/2021) e processo administrativo (Lei nº 9.784/1999) caem com casos práticos." },
    { tema: "Direito Constitucional", peso: 4, dica: "Foco em Administração Pública (art. 37), direitos fundamentais e organização do Estado." },
    { tema: "Língua Portuguesa", peso: 4, dica: "Interpretação de texto longa + gramática normativa; treine cronometrado." },
    { tema: "Raciocínio Lógico e Quantitativo", peso: 4, dica: "Proposições, conjuntos, porcentagem e juros básicos até automatizar." },
    { tema: "Informática e Segurança da Informação", peso: 3, dica: "Planilhas, redes, nuvem e boas práticas de segurança; revise por questões." },
    { tema: "Língua Inglesa", peso: 3, dica: "Leitura instrumental: textos técnicos curtos, vocabulário financeiro e falsos cognatos." },
    { tema: "Gestão Pública e Ética", peso: 3, dica: "Governança, transparência, LAI e código de ética do servidor; leitura da lei seca rende muito." },
  ],
  "bacen-auditor": [
    { tema: "Economia e Política Monetária", peso: 5, dica: "Inflação, Selic, câmbio e modelos macro: entenda o mecanismo, não só a fórmula." },
    { tema: "Finanças e Mercado Financeiro", peso: 5, dica: "Renda fixa, derivativos, risco e regulação prudencial (Basileia) são recorrentes." },
    { tema: "Contabilidade e Auditoria", peso: 4, dica: "Demonstrações, normas contábeis e análise de balanços de instituições financeiras." },
    { tema: "Direito Constitucional e Administrativo", peso: 4, dica: "Ordem econômica e financeira (arts. 170–192 da CF) + regime jurídico do BCB." },
    { tema: "Estatística e Métodos Quantitativos", peso: 4, dica: "Probabilidade, inferência e regressão; treine cálculo com tempo limitado." },
    { tema: "Sistema Financeiro Nacional", peso: 4, dica: "Estrutura, supervisão, resolução bancária e sistema de pagamentos (Pix, SPB)." },
    { tema: "Língua Portuguesa", peso: 3, dica: "Interpretação densa e gramática; não deixe pontos fáceis para trás." },
    { tema: "Língua Inglesa", peso: 3, dica: "Textos de economia e finanças; vocabulário técnico decide a nota." },
  ],
  "receita-auditor": [
    { tema: "Direito Tributário e Legislação Tributária", peso: 5, dica: "CTN, tributos federais (IR, IPI, PIS/Cofins) e processo administrativo fiscal: é a matéria que mais classifica." },
    { tema: "Contabilidade Geral e Avançada", peso: 5, dica: "Escrituração, demonstrações e normas (CPC); resolva questões longas de cálculo toda semana." },
    { tema: "Auditoria", peso: 4, dica: "Normas de auditoria, evidências e procedimentos; ligue cada tópico à fiscalização tributária." },
    { tema: "Legislação Aduaneira", peso: 4, dica: "Importação, exportação, regimes aduaneiros e valoração; lei seca + questões." },
    { tema: "Direito Constitucional e Administrativo", peso: 4, dica: "Sistema tributário na CF (arts. 145–162), limitações ao poder de tributar e atos administrativos." },
    { tema: "Direito Civil, Penal e Empresarial", peso: 3, dica: "Contratos, crimes tributários e sociedades; foque nos dispositivos mais cobrados." },
    { tema: "Língua Portuguesa e Inglês/Espanhol", peso: 3, dica: "Interpretação e gramática; no idioma estrangeiro, leitura instrumental diária." },
    { tema: "Raciocínio Lógico, Estatística e Informática", peso: 3, dica: "Lógica proposicional, probabilidade e ferramentas de análise de dados." },
  ],
  "receita-analista": [
    { tema: "Legislação Tributária", peso: 5, dica: "Tributos federais e obrigações acessórias no nível de aplicação prática." },
    { tema: "Contabilidade Geral", peso: 5, dica: "Lançamentos, balancete, DRE e balanço patrimonial sem hesitar." },
    { tema: "Direito Constitucional e Administrativo", peso: 4, dica: "Art. 37, direitos fundamentais, atos e processo administrativo." },
    { tema: "Legislação Aduaneira", peso: 4, dica: "Despacho aduaneiro, regimes especiais e infrações mais comuns." },
    { tema: "Língua Portuguesa", peso: 4, dica: "Interpretação + gramática; é matéria de nota alta para quem treina." },
    { tema: "Raciocínio Lógico", peso: 3, dica: "Proposições, negação, conjuntos e problemas de contagem." },
    { tema: "Informática", peso: 3, dica: "Planilhas, banco de dados básico e segurança da informação." },
    { tema: "Administração Geral e Pública", peso: 3, dica: "Planejamento, organização, gestão de processos e governança." },
  ],
  anpd: [
    { tema: "LGPD e Proteção de Dados", peso: 5, dica: "Lei nº 13.709/2018 inteira: bases legais, direitos do titular, sanções e papel da ANPD." },
    { tema: "Direito Constitucional e Administrativo", peso: 5, dica: "Privacidade como direito fundamental, atos, processo administrativo e sanções." },
    { tema: "Segurança da Informação", peso: 4, dica: "Gestão de riscos, controles, incidentes e normas de referência (família ISO 27000)." },
    { tema: "Governança e Gestão de Dados", peso: 4, dica: "Ciclo de vida do dado, qualidade, catalogação e programa de privacidade." },
    { tema: "Tecnologia e Sistemas de Informação", peso: 3, dica: "Redes, nuvem, criptografia e anonimização/pseudonimização na prática." },
    { tema: "Língua Portuguesa", peso: 3, dica: "Interpretação de textos normativos e gramática aplicada." },
    { tema: "Língua Inglesa", peso: 3, dica: "Textos sobre privacidade e regulação internacional (ex.: GDPR europeu)." },
    { tema: "Gestão Pública e Regulação", peso: 3, dica: "Agências reguladoras, análise de impacto regulatório e fiscalização orientadora." },
  ],
  "bnb-analista": [
    { tema: "Conhecimentos Bancários", peso: 5, dica: "Produtos e serviços, SFN, Pix, crédito e garantias; detalhe trocado é a armadilha clássica." },
    { tema: "Matemática Financeira", peso: 5, dica: "Juros simples/compostos, descontos, amortização (SAC/Price) com velocidade." },
    { tema: "Língua Portuguesa", peso: 4, dica: "Interpretação e gramática normativa; treine com provas da banca do edital." },
    { tema: "Atendimento, Vendas e Negociação", peso: 4, dica: "Qualidade no atendimento, CRM e técnicas de venda consultiva." },
    { tema: "Raciocínio Lógico e Matemática", peso: 3, dica: "Porcentagem, razão/proporção, conjuntos e lógica proposicional." },
    { tema: "Informática", peso: 3, dica: "Planilhas, editor de texto, internet e segurança digital." },
    { tema: "Ética, Compliance e PLD/FT", peso: 3, dica: "Prevenção à lavagem de dinheiro, sigilo bancário e conduta profissional." },
    { tema: "Atualidades do Mercado Financeiro", peso: 3, dica: "Open Finance, Pix, crédito rural e desenvolvimento regional (missão do BNB)." },
  ],
  "bnb-ti": [
    { tema: "Desenvolvimento de Sistemas", peso: 5, dica: "Linguagens, APIs, testes e versionamento; pratique com questões de código comentado." },
    { tema: "Banco de Dados", peso: 5, dica: "Modelagem, SQL (joins, agregações), transações e NoSQL básico." },
    { tema: "Redes e Segurança da Informação", peso: 4, dica: "Protocolos, criptografia, autenticação e resposta a incidentes." },
    { tema: "Engenharia de Software e Métodos Ágeis", peso: 4, dica: "Requisitos, UML, Scrum/Kanban e qualidade de software." },
    { tema: "Governança e Gestão de TI", peso: 3, dica: "ITIL, COBIT e gestão de projetos no nível conceitual cobrado." },
    { tema: "Conhecimentos Bancários", peso: 3, dica: "SFN, meios de pagamento e produtos do banco: pontos que o pessoal de TI costuma perder." },
    { tema: "Língua Portuguesa", peso: 3, dica: "Interpretação e gramática; não subestime a parte geral." },
    { tema: "Raciocínio Lógico", peso: 3, dica: "Lógica proposicional, conjuntos e sequências." },
  ],
  "bnb-advogado": [
    { tema: "Direito Civil e Processual Civil", peso: 5, dica: "Contratos, obrigações, garantias e execução: o dia a dia jurídico do banco." },
    { tema: "Direito Empresarial e Bancário", peso: 5, dica: "Títulos de crédito, recuperação judicial/falência e contratos bancários." },
    { tema: "Direito do Trabalho e Processual do Trabalho", peso: 4, dica: "CLT, verbas rescisórias e processo trabalhista com foco em empregador público." },
    { tema: "Direito Constitucional e Administrativo", peso: 4, dica: "Empresas estatais, licitações (Lei nº 14.133/2021) e responsabilidade civil." },
    { tema: "Direito Tributário", peso: 3, dica: "Tributos sobre operações financeiras e imunidades relevantes." },
    { tema: "Recuperação de Crédito e Garantias", peso: 4, dica: "Alienação fiduciária, hipoteca, penhor e execução de cédulas de crédito." },
    { tema: "Língua Portuguesa", peso: 3, dica: "Interpretação de textos jurídicos e gramática normativa." },
    { tema: "Ética Profissional e Estatuto da OAB", peso: 3, dica: "Lei nº 8.906/1994 e Código de Ética: leitura seca rende pontos diretos." },
  ],
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { BANCAS, LICOES, MAPAS };
}
