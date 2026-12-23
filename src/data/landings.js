// /src/data/landings.js
// Páginas de segmento (público ideal da OTD) e de cidade/região (Grande ABC, capital e litoral).
// Cada página tem conteúdo próprio: dores, contexto, regras do setor e FAQ específicos.
// Renderizadas por src/pages/LandingPage.jsx; rotas registradas no vite.config.js.

const SEGMENTOS = [
  {
    path: "/segmentos/escritorios-de-advocacia/",
    tipo: "segmento",
    nomeCurto: "Advocacia",
    titulo: "Presença Digital para Escritórios de Advocacia no ABC | OTD",
    descricao: "Site, Google Meu Negócio e atendimento digital para escritórios de advocacia do Grande ABC, dentro das regras de publicidade do Provimento 205/2021 da OAB.",
    label: "Escritórios de advocacia no Grande ABC",
    h1: "Presença digital para escritórios de advocacia no Grande ABC",
    intro: "A One Thank Digital estrutura a presença digital de escritórios de advocacia de Santo André e região: site institucional, perfil no Google e atendimento organizado — com conteúdo informativo e sóbrio, dentro dos limites do Provimento 205/2021 da OAB.",
    dores: [
      { titulo: "INVISÍVEL NA BUSCA", texto: "Quem precisa de um advogado pesquisa no Google antes de pedir indicação — e o mapa mostra outros escritórios primeiro." },
      { titulo: "MEDO DE ERRAR NA ÉTICA", texto: "Por receio das regras da OAB, o escritório não publica nada e deixa o perfil e o site parados há anos." },
      { titulo: "CONTATOS SEM TRIAGEM", texto: "Mensagens chegam pelo WhatsApp de cada advogado, sem registro, sem retorno organizado e sem histórico." }
    ],
    contexto: {
      titulo: "PUBLICIDADE INFORMATIVA <span>QUE GERA CONFIANÇA.</span>",
      texto: "O cliente de um escritório não compra por impulso: ele pesquisa, compara e procura sinais de seriedade. Um site claro sobre as áreas de atuação, artigos que explicam direitos e um perfil completo no Google fazem exatamente isso — informam, sem prometer resultado.<br/><br/>É o tipo de presença que o Provimento 205/2021 incentiva: marketing de conteúdo, discreto e sóbrio, em vez de captação agressiva.",
      imagem: "/servico-website.png",
      alt: "Site institucional para escritório de advocacia"
    },
    solucaoTitulo: "O QUE FAZEMOS PARA ESCRITÓRIOS.",
    solucoes: [
      { titulo: "SITE INSTITUCIONAL SÓBRIO", texto: "Uma página para cada área de atuação, apresentação da equipe, conteúdo educativo e estrutura de busca — sem promessas de resultado nem expressões de autoengrandecimento." },
      { titulo: "PERFIL NO GOOGLE COMPLETO", texto: "Nome real do escritório, categoria correta, áreas de atuação, fotos sóbrias e publicações informativas, com orientação sobre como responder avaliações preservando o sigilo." },
      { titulo: "ATENDIMENTO ORGANIZADO", texto: "Contatos do site e do WhatsApp centralizados em um único número oficial, com triagem inicial e registro em CRM, para nenhum potencial cliente ficar sem retorno." }
    ],
    regras: {
      titulo: "ATENÇÃO ÀS REGRAS DA OAB",
      texto: "Todo o trabalho segue o Provimento 205/2021 do Conselho Federal da OAB: publicidade informativa, discreta e sóbria; sem referência a honorários como forma de captação; sem promessa de resultado; especialidade apenas com título que a comprove. Nas respostas a avaliações, nenhum dado de cliente ou de caso é exposto. Em situações específicas, recomendamos consultar o Tribunal de Ética da seccional."
    },
    links: [
      { href: "/insights/google-meu-negocio-para-advogados/", texto: "GOOGLE MEU NEGÓCIO PARA ADVOGADOS", publicaEm: "2026-11-17" },
      { href: "/guia/google-meu-negocio/", texto: "GUIA DE SEO LOCAL" },
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/onehub/", texto: "WHATSAPP OFICIAL COM IA" }
    ],
    faqs: [
      { q: "Escritório de advocacia pode ter site e perfil no Google?", a: "Sim. O Provimento 205/2021 da OAB admite a publicidade informativa e o marketing de conteúdo. Site institucional e perfil no Google com informações objetivas, áreas de atuação e conteúdo educativo são compatíveis com as regras, desde que mantenham caráter discreto e sóbrio." },
      { q: "Vocês escrevem os conteúdos do escritório?", a: "Estruturamos e redigimos os textos institucionais e podemos produzir conteúdo educativo a partir das orientações dos advogados. Todo conteúdo técnico-jurídico é revisado e aprovado pelo escritório antes da publicação." },
      { q: "É possível anunciar no Google sendo advogado?", a: "O provimento admite anúncios, inclusive pagos, nos meios permitidos, desde que o conteúdo seja informativo e respeite as vedações do Código de Ética, como a captação de clientela e a referência a honorários como chamariz." },
      { q: "Como fica o sigilo profissional nas avaliações do Google?", a: "As respostas nunca confirmam que a pessoa foi cliente nem mencionam detalhes do atendimento. Orientamos o escritório a responder de forma cordial e genérica, oferecendo um canal reservado quando necessário." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>POR QUEM PROCURA UM ADVOGADO</em>",
    servicoNome: "Presença digital para escritórios de advocacia",
    publico: "Escritórios de advocacia"
  },
  {
    path: "/segmentos/escritorios-de-contabilidade/",
    tipo: "segmento",
    nomeCurto: "Contabilidade",
    titulo: "Presença Digital para Escritórios de Contabilidade no ABC | OTD",
    descricao: "Site, Google Meu Negócio e automação de atendimento para escritórios de contabilidade do Grande ABC que querem atrair empresas e organizar a captação.",
    label: "Escritórios de contabilidade no Grande ABC",
    h1: "Presença digital para escritórios de contabilidade no Grande ABC",
    intro: "A One Thank Digital ajuda escritórios contábeis de Santo André e região a serem encontrados por empresas que procuram contador, a explicar seus serviços com clareza e a organizar o atendimento — da primeira mensagem à proposta.",
    dores: [
      { titulo: "INDICAÇÃO NÃO ESCALA", texto: "O escritório cresce só por indicação e não aparece para quem pesquisa \"contador em Santo André\" ou \"abrir empresa no ABC\"." },
      { titulo: "PROPOSTAS PERDIDAS", texto: "Pedidos de orçamento chegam por e-mail, WhatsApp e telefone, e muitos ficam sem acompanhamento até o cliente fechar com outro." },
      { titulo: "SERVIÇO DIFÍCIL DE EXPLICAR", texto: "O cliente não entende a diferença entre os planos e escolhe pelo menor preço, sem perceber o valor da assessoria." }
    ],
    contexto: {
      titulo: "O EMPRESÁRIO PESQUISA <span>ANTES DE TROCAR DE CONTADOR.</span>",
      texto: "Abrir uma empresa, trocar de contador ou sair do MEI são decisões que começam numa busca no Google. Quem aparece com um perfil completo, avaliações recentes e um site que explica os serviços com clareza sai na frente — antes mesmo do primeiro contato.<br/><br/>Para escritórios contábeis, a presença digital também educa: conteúdo sobre regimes tributários, obrigações e prazos atrai exatamente o cliente que valoriza assessoria.",
      imagem: "/servico-google-maps.png",
      alt: "Escritório de contabilidade encontrado no Google Maps"
    },
    solucaoTitulo: "O QUE FAZEMOS PARA ESCRITÓRIOS CONTÁBEIS.",
    solucoes: [
      { titulo: "SITE QUE EXPLICA OS SERVIÇOS", texto: "Páginas para abertura de empresa, troca de contador, departamento pessoal e assessoria tributária, com linguagem clara para o empresário e estrutura de busca." },
      { titulo: "GOOGLE MEU NEGÓCIO ATIVO", texto: "Perfil completo com categorias e serviços corretos, rotina de avaliações após cada entrega e publicações sobre prazos e obrigações do mês." },
      { titulo: "FUNIL DE PROPOSTAS NO CRM", texto: "Cada pedido de orçamento entra no CRM com responsável e prazo de retorno. Lembretes automáticos pelo WhatsApp oficial evitam que propostas esfriem." }
    ],
    regras: {
      titulo: "ATENÇÃO AO CÓDIGO DE ÉTICA",
      texto: "A comunicação segue o Código de Ética Profissional do Contador (NBC PG 01): publicidade de natureza técnica, sem mercantilização, e com a identificação profissional exigida — nome, categoria e número de registro no CRC — nos anúncios e materiais do escritório."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/automacao-digital/", texto: "AUTOMAÇÃO E CRM" },
      { href: "/insights/como-pedir-avaliacoes-no-google/", texto: "COMO PEDIR AVALIAÇÕES", publicaEm: "2026-11-03" },
      { href: "/insights/o-que-e-crm-pequenas-empresas/", texto: "O QUE É CRM" }
    ],
    faqs: [
      { q: "Escritório de contabilidade pode fazer marketing digital?", a: "Sim. O Código de Ética do Contador (NBC PG 01) permite a publicidade dos serviços, desde que tenha natureza técnica, não seja mercantilista e traga a identificação profissional, como o número de registro no CRC." },
      { q: "Vale a pena ter site se o escritório já vive de indicação?", a: "Sim. Mesmo quem chega por indicação pesquisa o escritório antes de ligar. Um site claro e um perfil bem avaliado confirmam a indicação e ainda trazem empresas que não conheciam o escritório." },
      { q: "Que tipo de conteúdo atrai clientes para contabilidade?", a: "Conteúdo que responde às dúvidas do empresário: como abrir empresa, quando sair do MEI, diferenças entre regimes tributários e prazos de obrigações. Esse conteúdo atrai quem valoriza assessoria, e não apenas preço." },
      { q: "A automação substitui o atendimento do escritório?", a: "Não. A automação organiza: registra cada contato, envia lembretes e faz a triagem inicial. As propostas e a assessoria continuam com a equipe, que passa a atender com mais contexto e menos retrabalho." }
    ],
    ctaTexto: "PRONTO PARA ATRAIR EMPRESAS <br /><em>ALÉM DA INDICAÇÃO</em>",
    servicoNome: "Presença digital para escritórios de contabilidade",
    publico: "Escritórios de contabilidade"
  },
  {
    path: "/segmentos/clinicas-e-consultorios/",
    tipo: "segmento",
    nomeCurto: "Clínicas",
    titulo: "Presença Digital para Clínicas e Consultórios no ABC | OTD",
    descricao: "Site, Google Meu Negócio e agendamento pelo WhatsApp para clínicas e consultórios do Grande ABC, com atenção às regras de publicidade dos conselhos de saúde.",
    label: "Clínicas e consultórios no Grande ABC",
    h1: "Presença digital para clínicas e consultórios no Grande ABC",
    intro: "A One Thank Digital estrutura a presença digital de clínicas e consultórios de Santo André e região: perfil no Google que leva a agendamentos, site com informações claras e atendimento pelo WhatsApp que não deixa paciente sem resposta.",
    dores: [
      { titulo: "AGENDA DEPENDENTE DE SORTE", texto: "A clínica não aparece no mapa quando o paciente pesquisa a especialidade no bairro, e a agenda oscila sem previsibilidade." },
      { titulo: "WHATSAPP SOBRECARREGADO", texto: "A recepção passa o dia respondendo as mesmas perguntas sobre convênio, horário e preparo — e mensagens fora do horário ficam sem resposta." },
      { titulo: "FALTAS E REMARCAÇÕES", texto: "Sem confirmação e lembrete, pacientes esquecem a consulta e o horário fica vazio." }
    ],
    contexto: {
      titulo: "O PACIENTE ESCOLHE <span>PELO QUE ENCONTRA NO GOOGLE.</span>",
      texto: "Antes de agendar, o paciente pesquisa a especialidade perto de casa, lê avaliações, confere o endereço e o horário. O perfil no Google e o site da clínica são, na prática, a primeira consulta.<br/><br/>Quando essas informações estão completas e o agendamento é simples, a clínica converte a busca em consulta marcada — inclusive à noite e no fim de semana.",
      imagem: "/servico-automacao.png",
      alt: "Agendamento automatizado pelo WhatsApp para clínicas"
    },
    solucaoTitulo: "O QUE FAZEMOS PARA CLÍNICAS.",
    solucoes: [
      { titulo: "PERFIL NO GOOGLE QUE AGENDA", texto: "Especialidades e serviços cadastrados, fotos do ambiente, horário atualizado, link de agendamento e rotina de avaliações para a clínica aparecer no mapa da região." },
      { titulo: "SITE CLARO E RÁPIDO", texto: "Páginas por especialidade e procedimento, informações de convênios e preparo, corpo clínico com registro profissional e estrutura de busca local." },
      { titulo: "ATENDIMENTO E LEMBRETES AUTOMÁTICOS", texto: "WhatsApp oficial com respostas às dúvidas frequentes, agendamento, confirmação e lembretes de consulta, com passagem para a recepção quando necessário." }
    ],
    regras: {
      titulo: "ATENÇÃO À PUBLICIDADE EM SAÚDE",
      texto: "Para clínicas médicas, a comunicação segue a Resolução CFM nº 2.336/2023: especialidades anunciadas apenas com RQE, imagens de \"antes e depois\" só com finalidade educativa e sem identificar o paciente, e depoimentos sem promessa de resultado. Odontologia, psicologia, fisioterapia e outras áreas seguem as normas dos respectivos conselhos, que verificamos em cada projeto."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/onehub/", texto: "WHATSAPP OFICIAL COM IA" },
      { href: "/insights/leads-fora-do-horario-como-atender-24h/", texto: "ATENDIMENTO FORA DO HORÁRIO" },
      { href: "/insights/como-pedir-avaliacoes-no-google/", texto: "COMO PEDIR AVALIAÇÕES", publicaEm: "2026-11-03" }
    ],
    faqs: [
      { q: "Clínica pode divulgar preço de consulta na internet?", a: "Para médicos, a Resolução CFM nº 2.336/2023 passou a permitir a divulgação de valores de consultas e formas de pagamento, com vedações como venda casada e premiações. Outras áreas da saúde seguem as regras do próprio conselho, que devem ser verificadas antes da divulgação." },
      { q: "O agendamento pelo WhatsApp pode ser automático?", a: "Sim. Pela API oficial do WhatsApp, a clínica pode responder dúvidas frequentes, oferecer horários, confirmar e lembrar consultas automaticamente, mantendo a recepção para os casos que exigem atendimento humano." },
      { q: "Como a clínica aparece no Google Maps do bairro?", a: "Com o Perfil da Empresa no Google completo e verificado, categorias e especialidades corretas, fotos reais, horário atualizado e avaliações recentes. A distância do paciente pesa, mas relevância e reputação fazem a diferença entre clínicas próximas." },
      { q: "Posso publicar fotos de antes e depois?", a: "No caso de médicos, a Resolução CFM nº 2.336/2023 permite imagens comparativas apenas com finalidade educativa e preservando a identidade do paciente. Outras profissões seguem as normas de seus conselhos." }
    ],
    ctaTexto: "PRONTO PARA TRANSFORMAR BUSCAS <br /><em>EM CONSULTAS AGENDADAS</em>",
    servicoNome: "Presença digital para clínicas e consultórios",
    publico: "Clínicas e consultórios de saúde"
  }
];

const CIDADES = [
  {
    path: "/atendimento/sao-bernardo-do-campo/",
    tipo: "cidade",
    nomeCurto: "São Bernardo do Campo",
    regiao: "Grande ABC",
    titulo: "Marketing Digital e Sites em São Bernardo do Campo | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para empresas de São Bernardo do Campo. Atendimento próximo, a partir de Santo André, para empresas B2B e de serviços.",
    label: "São Bernardo do Campo",
    h1: "Presença digital para empresas de São Bernardo do Campo",
    intro: "A One Thank Digital atende empresas de São Bernardo do Campo a partir de Santo André, na cidade vizinha: site profissional, perfil no Google, SEO e automação de atendimento para empresas B2B, indústrias e prestadores de serviço.",
    dores: [
      { titulo: "FORNECEDOR INVISÍVEL", texto: "Empresas que atendem a cadeia industrial da cidade dependem de indicação e não aparecem quando o comprador pesquisa um fornecedor." },
      { titulo: "CONCORRÊNCIA DA CAPITAL", texto: "A cidade é vizinha de São Paulo, e quem não ocupa as buscas locais perde clientes para empresas de fora da região." },
      { titulo: "SITE QUE NÃO VENDE", texto: "O site existe, mas é antigo, lento no celular e não gera pedidos de orçamento." }
    ],
    contexto: {
      titulo: "A MAIOR CIDADE DO ABC <span>TAMBÉM PESQUISA NO GOOGLE.</span>",
      texto: "Com tradição industrial e uma rede extensa de fornecedores e prestadores de serviço, São Bernardo tem um mercado B2B em que a decisão de compra é técnica — e começa numa pesquisa. Ter um site que comprova capacidade e um perfil bem posicionado no mapa é o que coloca a empresa na lista de cotação.<br/><br/>Para quem atende o consumidor final, a disputa é por bairro: o Google mostra primeiro os perfis mais relevantes e bem avaliados perto de quem pesquisa.",
      imagem: "/servico-seo.png",
      alt: "Empresa de São Bernardo do Campo no topo do Google"
    },
    solucaoTitulo: "COMO ATENDEMOS SÃO BERNARDO.",
    solucoes: [
      { titulo: "SITES PARA B2B E INDÚSTRIA", texto: "Sites que apresentam capacidade técnica, certificações, portfólio e formas de contato, com páginas por linha de produto ou serviço e estrutura de busca." },
      { titulo: "GOOGLE MEU NEGÓCIO POR REGIÃO", texto: "Perfil configurado com endereço ou área de atendimento corretos, categorias e serviços precisos para aparecer nas buscas da cidade e dos bairros atendidos." },
      { titulo: "AUTOMAÇÃO COMERCIAL", texto: "Pedidos de orçamento centralizados no CRM e atendimento pelo WhatsApp oficial, com acompanhamento até a proposta." }
    ],
    regras: {
      titulo: "ATENDIMENTO EM SÃO BERNARDO",
      texto: "Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro, cidade vizinha de São Bernardo. Fazemos reuniões presenciais com agendamento e acompanhamos os projetos também por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h."
    },
    links: [
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/servicos/criacao-de-sites/sao-bernardo-do-campo/", texto: "CRIAÇÃO DE SITES EM SÃO BERNARDO" },
      { href: "/servicos/google-meu-negocio/sao-bernardo-do-campo/", texto: "GOOGLE MEU NEGÓCIO EM SÃO BERNARDO", publicaEm: "2027-01-06" },
      { href: "/servicos/automacao-digital/sao-bernardo-do-campo/", texto: "AUTOMAÇÃO NO WHATSAPP EM SÃO BERNARDO", publicaEm: "2027-01-06" },
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/seo-trafego-organico/", texto: "SEO E TRÁFEGO ORGÂNICO" },
      { href: "/servicos/automacao-digital/", texto: "AUTOMAÇÃO E CRM" }
    ],
    faqs: [
      { q: "Vocês atendem presencialmente em São Bernardo do Campo?", a: "Sim. Estamos em Santo André, cidade vizinha, e fazemos reuniões presenciais com agendamento. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp." },
      { q: "Minha empresa fica em São Bernardo. Ela aparece em buscas de Santo André?", a: "A distância de quem pesquisa é um dos fatores do Google, então o perfil tende a aparecer com mais força perto do endereço. Para atender várias cidades do ABC, trabalhamos a área de atendimento do perfil, páginas no site para cada região e a reputação da empresa." },
      { q: "Vocês fazem sites para indústrias e fornecedores B2B?", a: "Sim. Desenvolvemos sites que apresentam capacidade técnica, portfólio e diferenciais para compradores e engenheiros, com estrutura de busca e formulários de cotação integrados ao CRM." },
      { q: "Quanto tempo leva para aparecer melhor no Google?", a: "Ajustes no perfil do Google costumam ter efeito em semanas. Posicionar o site para buscas de serviço na cidade leva alguns meses de trabalho consistente, dependendo da concorrência do setor." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>EM SÃO BERNARDO DO CAMPO</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em São Bernardo do Campo",
    cidade: "São Bernardo do Campo"
  },
  {
    path: "/atendimento/sao-caetano-do-sul/",
    tipo: "cidade",
    nomeCurto: "São Caetano do Sul",
    regiao: "Grande ABC",
    titulo: "Marketing Digital e Sites em São Caetano do Sul | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para empresas de São Caetano do Sul. Presença digital à altura de um público exigente, com atendimento próximo.",
    label: "São Caetano do Sul",
    h1: "Presença digital para empresas de São Caetano do Sul",
    intro: "A One Thank Digital atende empresas de São Caetano do Sul a partir de Santo André, cidade vizinha: site profissional, perfil no Google, SEO e automação de atendimento para escritórios, clínicas, comércio e prestadores de serviço.",
    dores: [
      { titulo: "CLIENTE EXIGENTE, VITRINE FRACA", texto: "O público da cidade compara antes de escolher — e um site desatualizado ou um perfil sem avaliações passa a impressão errada." },
      { titulo: "DISPUTA QUARTEIRÃO A QUARTEIRÃO", texto: "Numa cidade compacta e densa, vários concorrentes estão a poucas quadras, e o mapa decide quem recebe a ligação." },
      { titulo: "ATENDIMENTO QUE NÃO ACOMPANHA", texto: "Mensagens fora do horário e retornos demorados fazem o cliente procurar a próxima opção da lista." }
    ],
    contexto: {
      titulo: "CIDADE COMPACTA, <span>CONCORRÊNCIA PRÓXIMA.</span>",
      texto: "São Caetano é o menor município do ABC em área e figura historicamente entre as cidades com maior IDH do país. Isso significa um público informado, que pesquisa, lê avaliações e compara antes de contratar — e concorrentes muito próximos uns dos outros.<br/><br/>Nesse cenário, a diferença está nos detalhes: perfil completo e ativo, avaliações recentes, site rápido e atendimento que responde na hora.",
      imagem: "/servico-google-maps.png",
      alt: "Empresa de São Caetano do Sul no Google Maps"
    },
    solucaoTitulo: "COMO ATENDEMOS SÃO CAETANO.",
    solucoes: [
      { titulo: "PERFIL NO GOOGLE DE ALTO PADRÃO", texto: "Fotos profissionais do ambiente, serviços detalhados, rotina de avaliações e publicações semanais para se destacar entre concorrentes vizinhos." },
      { titulo: "SITE À ALTURA DO PÚBLICO", texto: "Design sob medida, velocidade no celular e conteúdo que responde às dúvidas de quem compara antes de decidir." },
      { titulo: "RESPOSTA IMEDIATA", texto: "WhatsApp oficial com triagem e respostas automáticas fora do horário, para nenhum contato esperar até o dia seguinte." }
    ],
    regras: {
      titulo: "ATENDIMENTO EM SÃO CAETANO",
      texto: "Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro, cidade vizinha de São Caetano do Sul. Fazemos reuniões presenciais com agendamento e acompanhamos os projetos também por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/google-meu-negocio/sao-caetano-do-sul/", texto: "GOOGLE MEU NEGÓCIO EM SÃO CAETANO" },
      { href: "/servicos/criacao-de-sites/sao-caetano-do-sul/", texto: "CRIAÇÃO DE SITES EM SÃO CAETANO", publicaEm: "2027-01-13" },
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/onehub/", texto: "WHATSAPP OFICIAL COM IA" },
      { href: "/insights/empresa-nao-aparece-google-maps/", texto: "EMPRESA NÃO APARECE NO MAPS?" }
    ],
    faqs: [
      { q: "Vocês atendem empresas de São Caetano do Sul presencialmente?", a: "Sim. Estamos em Santo André, cidade vizinha, e fazemos reuniões presenciais com agendamento. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp." },
      { q: "Como me destacar no mapa se há concorrentes na mesma rua?", a: "Quando a distância é parecida, pesam a relevância e o destaque do perfil: categoria e serviços corretos, fotos reais, publicações frequentes e um fluxo constante de avaliações recentes, além de um site que confirme as informações." },
      { q: "Vocês atendem comércio e varejo ou só empresas B2B?", a: "Atendemos empresas de serviço, escritórios, clínicas e também comércio local. O foco é sempre o mesmo: ser encontrado por quem pesquisa e transformar o contato em cliente." },
      { q: "Preciso de site se já tenho Instagram?", a: "O Instagram atrai atenção, mas o site é o ativo que aparece no Google, que você controla e que converte visitantes em contatos. Os dois funcionam melhor juntos." }
    ],
    ctaTexto: "PRONTO PARA SE DESTACAR <br /><em>EM SÃO CAETANO DO SUL</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em São Caetano do Sul",
    cidade: "São Caetano do Sul"
  },
  {
    path: "/atendimento/diadema/",
    tipo: "cidade",
    nomeCurto: "Diadema",
    regiao: "Grande ABC",
    titulo: "Marketing Digital e Sites em Diadema | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para indústrias, distribuidores e prestadores de serviço de Diadema, com atendimento a partir de Santo André.",
    label: "Diadema",
    h1: "Presença digital para empresas de Diadema",
    intro: "A One Thank Digital atende empresas de Diadema a partir de Santo André: sites que apresentam capacidade técnica, perfil no Google, SEO e automação comercial para pequenas e médias indústrias, distribuidores e prestadores de serviço.",
    dores: [
      { titulo: "CAPACIDADE QUE NINGUÉM VÊ", texto: "A empresa tem estrutura e experiência, mas o site não mostra o que ela fabrica, atende ou certifica." },
      { titulo: "COTAÇÕES QUE NÃO CHEGAM", texto: "Compradores de outras cidades pesquisam fornecedores no Google e encontram apenas os concorrentes." },
      { titulo: "VENDA PRESA AO VENDEDOR", texto: "O relacionamento comercial está no celular de cada vendedor, sem histórico e sem acompanhamento das cotações." }
    ],
    contexto: {
      titulo: "PARQUE INDUSTRIAL <span>QUE PRECISA SER ENCONTRADO.</span>",
      texto: "Diadema reúne um parque industrial diversificado, com muitas pequenas e médias empresas que vendem para outras empresas. Nesse mercado, o comprador pesquisa fornecedores, compara capacidade e pede cotação — e quem não aparece nem entra na concorrência.<br/><br/>Um site técnico, bem estruturado para busca, abre portas para clientes de toda a Grande São Paulo, sem depender só da carteira atual.",
      imagem: "/servico-website.png",
      alt: "Site técnico para indústria de Diadema"
    },
    solucaoTitulo: "COMO ATENDEMOS DIADEMA.",
    solucoes: [
      { titulo: "SITE TÉCNICO E CATÁLOGO", texto: "Páginas por produto, processo ou serviço, com especificações, certificações e formulário de cotação — conteúdo que o comprador técnico procura." },
      { titulo: "SEO PARA BUSCAS DE FORNECEDOR", texto: "Estrutura de busca para termos que o comprador usa ao procurar fornecedores, além de perfil no Google completo." },
      { titulo: "CRM DE COTAÇÕES", texto: "Cada cotação registrada com responsável, valor e prazo, com lembretes de acompanhamento pelo WhatsApp oficial." }
    ],
    regras: {
      titulo: "ATENDIMENTO EM DIADEMA",
      texto: "Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro. Atendemos empresas de Diadema com reuniões presenciais agendadas e acompanhamento por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h."
    },
    links: [
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/servicos/google-meu-negocio/diadema/", texto: "GOOGLE MEU NEGÓCIO EM DIADEMA", publicaEm: "2027-01-13" },
      { href: "/servicos/seo-trafego-organico/", texto: "SEO E TRÁFEGO ORGÂNICO" },
      { href: "/servicos/automacao-digital/", texto: "AUTOMAÇÃO E CRM" },
      { href: "/insights/concorrente-aparece-antes-no-google/", texto: "CONCORRENTE APARECE ANTES?" }
    ],
    faqs: [
      { q: "Vocês atendem indústrias de Diadema?", a: "Sim. Desenvolvemos sites técnicos, estrutura de busca e organização comercial para pequenas e médias indústrias, distribuidores e prestadores de serviço B2B de Diadema." },
      { q: "Indústria precisa de Google Meu Negócio?", a: "Sim. Além de aparecer no mapa para buscas da região, o perfil confirma que a empresa existe e funciona no endereço, o que dá segurança ao comprador que está pesquisando fornecedores." },
      { q: "O site pode ter catálogo de produtos sem venda online?", a: "Sim. Para B2B, o mais comum é um catálogo técnico com formulário de cotação, sem carrinho de compras. O pedido vai direto para o CRM e para o vendedor responsável." },
      { q: "Vocês fazem reuniões presenciais em Diadema?", a: "Sim, com agendamento. O acompanhamento do projeto também acontece por reuniões online e WhatsApp." }
    ],
    ctaTexto: "PRONTO PARA RECEBER COTAÇÕES <br /><em>PELO GOOGLE</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em Diadema",
    cidade: "Diadema"
  },
  {
    path: "/atendimento/maua/",
    tipo: "cidade",
    nomeCurto: "Mauá",
    regiao: "Grande ABC",
    titulo: "Marketing Digital e Sites em Mauá | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para empresas de Mauá: indústria, comércio e serviços com presença digital estruturada e atendimento próximo.",
    label: "Mauá",
    h1: "Presença digital para empresas de Mauá",
    intro: "A One Thank Digital atende empresas de Mauá a partir de Santo André, cidade vizinha: site profissional, perfil no Google, SEO e automação de atendimento para prestadores de serviço, comércio, clínicas e empresas ligadas à indústria.",
    dores: [
      { titulo: "PERDENDO CLIENTES PARA A VIZINHANÇA", texto: "Quem pesquisa um serviço em Mauá encontra empresas de Santo André e de outras cidades antes das locais." },
      { titulo: "PERFIL ABANDONADO", texto: "O perfil no Google foi criado anos atrás, sem fotos, sem avaliações recentes e com horário desatualizado." },
      { titulo: "SEM TEMPO PARA RESPONDER", texto: "O dono atende, vende e executa — e as mensagens do WhatsApp acumulam sem resposta." }
    ],
    contexto: {
      titulo: "A EMPRESA LOCAL <span>PRECISA OCUPAR A BUSCA LOCAL.</span>",
      texto: "Mauá tem uma economia que combina indústria — com destaque para o polo petroquímico na divisa com Santo André — e um comércio e setor de serviços em crescimento. Muitos negócios locais ainda não ocupam as buscas da própria cidade, o que abre espaço para quem se estruturar primeiro.<br/><br/>Perfil completo, avaliações recentes e um site simples e rápido já colocam a empresa à frente da maior parte da concorrência local.",
      imagem: "/servico-google-maps.png",
      alt: "Empresa de Mauá no Google Maps"
    },
    solucaoTitulo: "COMO ATENDEMOS MAUÁ.",
    solucoes: [
      { titulo: "GOOGLE MEU NEGÓCIO REVITALIZADO", texto: "Revisão completa do perfil: categorias, serviços, fotos, horário, publicações e rotina de avaliações para voltar a aparecer nas buscas da cidade." },
      { titulo: "SITE DE PRESENÇA OU INSTITUCIONAL", texto: "Do site enxuto, para dar credibilidade, ao institucional com uma página por serviço — conforme o papel que o site precisa cumprir." },
      { titulo: "WHATSAPP QUE RESPONDE SOZINHO", texto: "Respostas automáticas às perguntas frequentes e triagem de contatos, para o dono focar em executar e fechar negócios." }
    ],
    regras: {
      titulo: "ATENDIMENTO EM MAUÁ",
      texto: "Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro, cidade vizinha de Mauá. Fazemos reuniões presenciais com agendamento e acompanhamos os projetos também por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/insights/quanto-custa-um-site-profissional/", texto: "QUANTO CUSTA UM SITE", publicaEm: "2026-10-27" },
      { href: "/insights/whatsapp-business-api-oficial-ou-app/", texto: "API OFICIAL DO WHATSAPP" }
    ],
    faqs: [
      { q: "Vocês atendem empresas de Mauá presencialmente?", a: "Sim. Estamos em Santo André, cidade vizinha, e fazemos reuniões presenciais com agendamento. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp." },
      { q: "Meu perfil no Google é antigo. Dá para recuperar a visibilidade?", a: "Na maioria dos casos, sim. Revisamos categorias, serviços, fotos e informações, ativamos publicações e uma rotina de avaliações. Perfis antigos e verificados costumam responder bem quando voltam a ter atividade." },
      { q: "Pequena empresa precisa de site?", a: "Depende do papel que o site vai cumprir. Para muitas pequenas empresas, um site de presença bem feito, rápido e com contato pelo WhatsApp já resolve. Quando o site precisa trazer clientes, vale um institucional com uma página por serviço." },
      { q: "A automação do WhatsApp serve para empresa pequena?", a: "Sim. Respostas automáticas às dúvidas mais comuns e a triagem de contatos economizam horas do dono e evitam que clientes desistam por demora na resposta." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>EM MAUÁ</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em Mauá",
    cidade: "Mauá"
  },
  {
    path: "/atendimento/sao-paulo/",
    tipo: "cidade",
    nomeCurto: "São Paulo",
    regiao: "Capital",
    titulo: "Marketing Digital e Sites em São Paulo (SP) | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para empresas da capital paulista, com atendimento próximo a partir de Santo André, cidade na divisa com São Paulo.",
    label: "São Paulo, capital",
    h1: "Presença digital para empresas de São Paulo",
    intro: "A One Thank Digital atende empresas da capital paulista a partir de Santo André, cidade que faz divisa com São Paulo: site profissional, perfil no Google, SEO e automação de atendimento para escritórios, clínicas e empresas B2B.",
    dores: [
      { titulo: "SOTERRADO PELA CONCORRÊNCIA", texto: "Para qualquer serviço há centenas de empresas na cidade, e as buscas genéricas ficam com os grandes players e os anúncios." },
      { titulo: "INVISÍVEL FORA DO PRÓPRIO BAIRRO", texto: "O mapa favorece quem está perto de quem pesquisa — e a empresa não aparece nos bairros onde estão seus melhores clientes." },
      { titulo: "INVESTIMENTO SEM RASTREIO", texto: "Site, anúncios e redes sociais funcionam separados, sem saber qual canal traz o contato que vira cliente." }
    ],
    contexto: {
      titulo: "O MAIOR MERCADO DO PAÍS <span>SE DISPUTA POR NICHO E POR BAIRRO.</span>",
      texto: "São Paulo concentra a maior economia do país e, por isso, as buscas genéricas estão entre as mais disputadas. A estratégia que funciona é ser específico: aparecer para o serviço certo, na região certa, para o público certo — com páginas por serviço, um perfil no Google forte na vizinhança do endereço e conteúdo que responde às dúvidas do cliente.<br/><br/>Para empresas B2B, o alcance é a cidade inteira: o comprador pesquisa pelo serviço, e um site técnico bem estruturado entra na lista de cotação independentemente do bairro.",
      imagem: "/servico-seo.png",
      alt: "Empresa de São Paulo bem posicionada no Google"
    },
    solucaoTitulo: "COMO ATENDEMOS A CAPITAL.",
    solucoes: [
      { titulo: "SEO DE NICHO E POR REGIÃO", texto: "Estrutura de busca para termos específicos do seu serviço e das regiões que você atende, onde a concorrência é menor e a intenção de compra é maior." },
      { titulo: "GOOGLE MEU NEGÓCIO NA VIZINHANÇA", texto: "Perfil completo, categorias precisas, fotos reais e rotina de avaliações para dominar o mapa nos bairros próximos ao endereço." },
      { titulo: "CONTATO QUE NÃO SE PERDE", texto: "Formulários e WhatsApp oficial centralizados no CRM, com origem de cada contato registrada para saber o que realmente traz clientes." }
    ],
    regras: {
      titulo: "ATENDIMENTO NA CAPITAL",
      texto: "Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro, cidade que faz divisa com São Paulo. Fazemos reuniões presenciais com agendamento e acompanhamos os projetos também por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h."
    },
    links: [
      { href: "/servicos/seo-trafego-organico/", texto: "SEO E TRÁFEGO ORGÂNICO" },
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/insights/concorrente-aparece-antes-no-google/", texto: "CONCORRENTE APARECE ANTES?" },
      { href: "/insights/como-aparecer-no-chatgpt-e-na-ia-do-google/", texto: "APARECER NO CHATGPT E NA IA DO GOOGLE", publicaEm: "2026-11-10" }
    ],
    faqs: [
      { q: "Uma agência de Santo André atende empresas de São Paulo?", a: "Sim. Santo André faz divisa com a capital, e fazemos reuniões presenciais com agendamento. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp, como na maioria dos projetos digitais." },
      { q: "Dá para aparecer no Google em São Paulo com tanta concorrência?", a: "Sim, com foco. Em vez de disputar termos genéricos, o trabalho mira buscas específicas de serviço e região, com páginas próprias para cada serviço, um perfil forte perto do endereço e reputação construída com avaliações. Os resultados vêm em meses, conforme a concorrência do setor." },
      { q: "Minha empresa atende a cidade toda. Como aparecer em outros bairros?", a: "O mapa favorece a proximidade do endereço, então o alcance em regiões mais distantes vem principalmente do site: páginas de serviço e conteúdo que posicionam na busca orgânica. Para empresas que atendem no local do cliente, o perfil também pode indicar a área de atendimento." },
      { q: "Vocês atendem empresas B2B da capital?", a: "Sim. Desenvolvemos sites técnicos, estrutura de busca para termos de fornecedor e organização comercial com CRM e WhatsApp oficial para empresas que vendem para outras empresas." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>EM SÃO PAULO</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em São Paulo",
    cidade: "São Paulo"
  },
  {
    path: "/atendimento/santos-e-baixada-santista/",
    tipo: "cidade",
    nomeCurto: "Santos e Baixada Santista",
    regiao: "Litoral",
    titulo: "Marketing Digital e Sites em Santos e Baixada | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e automação para empresas de Santos, São Vicente, Guarujá, Praia Grande e toda a Baixada Santista. Atendimento online e presencial.",
    label: "Santos e Baixada Santista",
    h1: "Presença digital para empresas de Santos e da Baixada Santista",
    intro: "A One Thank Digital atende empresas de Santos, São Vicente, Guarujá, Praia Grande, Cubatão e demais cidades da Baixada Santista: site profissional, perfil no Google, SEO e automação de atendimento para escritórios, clínicas, fornecedores do porto e negócios de turismo.",
    dores: [
      { titulo: "MOVIMENTO QUE VARIA COM A TEMPORADA", texto: "A demanda dispara no verão e nos feriados e cai no resto do ano — e a empresa não tem um canal que traga clientes fora da temporada." },
      { titulo: "VISITANTE QUE NÃO ENCONTRA", texto: "Quem chega à cidade pesquisa \"perto de mim\" no celular, e perfis incompletos ou sem avaliações ficam fora da lista." },
      { titulo: "FORNECEDOR DO PORTO SEM VITRINE", texto: "Empresas de logística, manutenção e serviços portuários vivem de contato pessoal e não aparecem quando o comprador pesquisa um fornecedor." }
    ],
    contexto: {
      titulo: "PORTO, SERVIÇOS E TURISMO <span>NA MESMA REGIÃO.</span>",
      texto: "A Baixada Santista reúne o maior porto do Brasil, o polo industrial de Cubatão, um setor de serviços que atende a população fixa e um turismo que multiplica a demanda em feriados e na temporada. Cada perfil de negócio pede uma estratégia diferente.<br/><br/>O fornecedor do porto precisa de um site técnico que entre na cotação; a clínica e o escritório precisam aparecer no mapa do bairro; o comércio e o turismo precisam ser encontrados no celular de quem acabou de chegar.",
      imagem: "/servico-google-maps.png",
      alt: "Empresa de Santos encontrada no Google Maps"
    },
    solucaoTitulo: "COMO ATENDEMOS A BAIXADA.",
    solucoes: [
      { titulo: "PERFIL PARA MORADOR E VISITANTE", texto: "Perfil no Google completo, com horários especiais de feriado, fotos recentes e avaliações respondidas, para aparecer tanto para quem mora quanto para quem está de passagem." },
      { titulo: "SITES PARA SERVIÇOS E B2B", texto: "Do site institucional de escritórios e clínicas ao site técnico de fornecedores portuários, com páginas por serviço e estrutura de busca." },
      { titulo: "ATENDIMENTO NO PICO DA TEMPORADA", texto: "WhatsApp oficial com respostas automáticas e triagem para absorver o volume de feriados sem deixar contato sem resposta." }
    ],
    regras: {
      titulo: "ATENDIMENTO NA BAIXADA SANTISTA",
      texto: "Atendemos a Baixada Santista online e presencialmente. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h — e, quando o projeto pede, vamos até a sua empresa. Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/onehub/", texto: "WHATSAPP OFICIAL COM IA" },
      { href: "/insights/empresa-nao-aparece-google-maps/", texto: "EMPRESA NÃO APARECE NO MAPS?" }
    ],
    faqs: [
      { q: "Vocês atendem presencialmente na Baixada Santista?", a: "Sim. Atendemos online e presencialmente: o dia a dia do projeto corre por reuniões online e WhatsApp, e quando é preciso estar no local — reunião com a equipe, levantamento ou treinamento — vamos até a sua empresa." },
      { q: "Como aproveitar a temporada no Google?", a: "Preparando o perfil antes do movimento: horários especiais de feriado, fotos recentes, publicações com novidades e respostas rápidas às avaliações. O WhatsApp também precisa estar pronto para o volume, com respostas automáticas às perguntas mais comuns." },
      { q: "Empresa que atende o porto precisa de presença digital?", a: "Sim. Áreas de compras e suprimentos pesquisam fornecedores no Google antes de pedir cotação. Um site técnico com capacidade, certificações e contato direto coloca a empresa na disputa." },
      { q: "Vocês atendem as outras cidades da Baixada além de Santos?", a: "Sim: São Vicente, Guarujá, Praia Grande, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe. A estratégia considera a cidade do endereço e a área que a empresa atende." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>NA BAIXADA SANTISTA</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO em Santos e na Baixada Santista",
    municipios: ["Santos", "São Vicente", "Guarujá", "Praia Grande", "Cubatão", "Bertioga", "Mongaguá", "Itanhaém", "Peruíbe"]
  },
  {
    path: "/atendimento/litoral-norte/",
    tipo: "cidade",
    nomeCurto: "Litoral Norte",
    regiao: "Litoral",
    titulo: "Marketing Digital e Sites no Litoral Norte de SP | OTD",
    descricao: "Sites, Google Meu Negócio, SEO e WhatsApp automatizado para pousadas, restaurantes e prestadores de serviço de Ubatuba, Caraguatatuba, São Sebastião e Ilhabela.",
    label: "Litoral Norte de São Paulo",
    h1: "Presença digital para empresas do Litoral Norte de São Paulo",
    intro: "A One Thank Digital atende empresas de Ubatuba, Caraguatatuba, São Sebastião e Ilhabela: perfil no Google, site, SEO e atendimento automatizado pelo WhatsApp para pousadas, restaurantes, passeios, imobiliárias e prestadores de serviço.",
    dores: [
      { titulo: "RESERVA QUE DEPENDE DA PLATAFORMA", texto: "Sem canal próprio, quase toda reserva passa por plataformas que cobram comissão — inclusive a do cliente que já conhecia o negócio." },
      { titulo: "WHATSAPP LOTADO NO FERIADO", texto: "Perguntas sobre disponibilidade, valores e como chegar chegam todas ao mesmo tempo, justamente quando a equipe está atendendo." },
      { titulo: "BUSCA FEITA ANTES DA VIAGEM", texto: "O visitante decide de casa, semanas antes. Quem tem perfil fraco e poucas fotos perde a escolha antes de o cliente pegar a estrada." }
    ],
    contexto: {
      titulo: "O CLIENTE PESQUISA <span>ANTES DE DESCER A SERRA.</span>",
      texto: "No Litoral Norte, boa parte dos clientes não mora na região: o visitante planeja da capital, do Vale do Paraíba ou de outros estados, pesquisa no Google, olha fotos e avaliações e decide antes de viajar. Por isso, a presença digital precisa funcionar à distância — com perfil completo, um site que mostra a experiência e um canal direto de reserva ou orçamento.<br/><br/>Para quem atende os moradores — clínicas, escritórios, construção e manutenção — vale a lógica do mapa local: perfil bem posicionado na cidade e atendimento que responde rápido.",
      imagem: "/servico-website.png",
      alt: "Site de pousada do Litoral Norte com reserva direta"
    },
    solucaoTitulo: "COMO ATENDEMOS O LITORAL NORTE.",
    solucoes: [
      { titulo: "PERFIL NO GOOGLE QUE ATRAI VISITANTES", texto: "Fotos que mostram a experiência, atributos e serviços completos, horários de temporada e avaliações respondidas — o que o viajante confere antes de escolher." },
      { titulo: "SITE COM CANAL DIRETO", texto: "Site rápido no celular, com fotos, informações da cidade e da praia e contato direto para reserva ou orçamento pelo WhatsApp." },
      { titulo: "WHATSAPP QUE RESPONDE NO PICO", texto: "Respostas automáticas sobre disponibilidade, localização e horários, com passagem para a equipe quando o cliente está pronto para fechar." }
    ],
    regras: {
      titulo: "ATENDIMENTO NO LITORAL NORTE",
      texto: "Atendemos o Litoral Norte online e presencialmente. O acompanhamento do dia a dia acontece por reuniões online e WhatsApp, de segunda a sexta, das 9h às 18h — e, quando o projeto pede, vamos até a sua empresa. Nossa base fica em Santo André, na Rua Monte Casseros, 281 — Centro."
    },
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/onehub/", texto: "WHATSAPP OFICIAL COM IA" },
      { href: "/insights/como-pedir-avaliacoes-no-google/", texto: "COMO PEDIR AVALIAÇÕES", publicaEm: "2026-11-03" }
    ],
    faqs: [
      { q: "Vocês atendem pousadas e restaurantes do Litoral Norte?", a: "Sim. Estruturamos o perfil no Google, o site e o atendimento pelo WhatsApp de pousadas, restaurantes e passeios. Atendemos online e presencialmente: quando é preciso estar no local, vamos até a sua empresa." },
      { q: "Ter site próprio ajuda a depender menos das plataformas de reserva?", a: "Ajuda. As plataformas continuam úteis para alcance, mas um site com canal direto e um perfil no Google com link de contato permitem que o cliente que já conhece o negócio reserve sem passar pela plataforma." },
      { q: "Como aparecer para quem pesquisa de São Paulo antes de viajar?", a: "Quando a busca inclui o nome da cidade, como \"pousada em Ubatuba\", o Google mostra resultados daquele lugar, mesmo que a pessoa esteja longe. Para aparecer, o perfil precisa ser relevante e bem avaliado, e o site deve ter páginas com a cidade e a região atendidas." },
      { q: "Atendem empresas que funcionam o ano todo, não só no turismo?", a: "Sim. Clínicas, escritórios, imobiliárias, construção e manutenção também precisam aparecer no mapa da cidade e responder rápido. A estratégia muda conforme o público, não a estrutura de trabalho." }
    ],
    ctaTexto: "PRONTO PARA SER ENCONTRADO <br /><em>ANTES DA VIAGEM</em>",
    servicoNome: "Sites, Google Meu Negócio e SEO no Litoral Norte de São Paulo",
    municipios: ["Ubatuba", "Caraguatatuba", "São Sebastião", "Ilhabela"]
  }
];

// Páginas de serviço + cidade (paginas-servico-cidade.md, 23/12/2026). Texto próprio de cada cidade.
const SERVICOS_CIDADE = [
  {
    path: "/servicos/google-meu-negocio/santo-andre/",
    tipo: "servico-cidade",
    nomeCurto: "Google Meu Negócio em Santo André",
    rotuloRodape: "Google Meu Negócio em Santo André",
    titulo: "Google Meu Negócio em Santo André | Apareça no Mapa — One Thank Digital",
    descricao: "Seu concorrente aparece no Maps em Santo André e você não? Perfil completo, bem avaliado e ativo para estar entre os 3 primeiros quando o cliente decide. Diagnóstico gratuito.",
    label: "Google Meu Negócio · Santo André",
    h1: "Google Meu Negócio em Santo André: apareça quando procuram o seu serviço",
    intro: "Quando alguém no Centro, no Campestre ou na Vila Assunção procura \"contador em Santo André\" ou \"clínica perto de mim\", o Google mostra três empresas no mapa. Só três. Se a sua não está ali, o cliente nem sabe que você existe — e chama o concorrente, mesmo ele sendo menor ou pior que você.",
    secoes: [
      { titulo: "Por que seu concorrente aparece e você não", texto: "O Google escolhe os três do mapa por relevância, distância e reputação. Distância você não controla. Os outros dois, sim: categoria certa, serviços cadastrados, horário atualizado, fotos reais, avaliações recentes respondidas e dados iguais no site e no perfil. Perfil abandonado perde para perfil vivo, toda semana." },
      { titulo: "O que a gente faz no seu perfil", texto: "Categorias, serviços e descrição completos; endereço e pino conferidos; rotina de pedidos de avaliação sem comprar nem filtrar cliente; resposta a todas as avaliações; publicação semanal no perfil; relatório mensal com ligações, rotas e cliques. Sem promessa de primeiro lugar — ninguém honesto garante isso. O que a gente garante é estrutura e rotina." },
      { titulo: "Para quem é em Santo André", texto: "Escritórios de contabilidade e advocacia, clínicas, prestadores e empresas locais que dependem de busca \"serviço + cidade\". A One Thank Digital fica na Rua Monte Casseros, 281, Centro — atendimento online ou presencial, você fala com quem executa." },
      { titulo: "Prazo honesto", texto: "Primeiros resultados entre 4 e 8 semanas de rotina consistente. Avaliação e atividade são sinais que o Google lê com o tempo, não da noite para o dia." }
    ],
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/guia/google-meu-negocio/", texto: "GUIA DE GOOGLE MEU NEGÓCIO" },
      { href: "/contato/", texto: "CONTATO EM SANTO ANDRÉ" }
    ],
    faqs: [
      { q: "Vocês garantem o primeiro lugar no mapa?", a: "Não. O Google decide por relevância, distância e reputação. A gente estrutura o perfil para competir entre os três primeiros, sem comprar avaliação." },
      { q: "Já tenho perfil, preciso disso?", a: "Ter perfil não é estar visível. O diagnóstico compara o seu perfil com os 3 primeiros do mapa na sua busca e mostra onde está o vazamento." },
      { q: "Quanto tempo leva para aparecer?", a: "Primeiros sinais entre 4 e 8 semanas, com rotina de avaliações e publicações." }
    ],
    ctaTexto: "Descubra onde seu perfil <em>está vazando cliente.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Google Meu Negócio em Santo André",
    cidade: "Santo André"
  },
  {
    path: "/servicos/criacao-de-sites/sao-bernardo-do-campo/",
    tipo: "servico-cidade",
    nomeCurto: "Criação de sites em São Bernardo",
    rotuloRodape: "Sites em São Bernardo do Campo",
    titulo: "Criação de Sites em São Bernardo do Campo | Site que Vende — One Thank Digital",
    descricao: "Site profissional em São Bernardo que o cliente entende em 5 segundos e o Google em 1: velocidade acima de 90, WhatsApp, celular revisado e busca desde o primeiro dia.",
    label: "Criação de sites · São Bernardo do Campo",
    h1: "Criação de sites em São Bernardo do Campo: um site que trabalha por você",
    intro: "São Bernardo tem indústria, escritório e clínica disputando o mesmo cliente no celular. Se o seu site demora para abrir, a pessoa volta para o Google e clica no concorrente. Site bonito que não abre rápido e não diz o que você faz em 5 segundos é vitrine com a porta trancada.",
    secoes: [
      { titulo: "O teste de 5 segundos", texto: "Abra o seu site pelo celular, no 4G, e conte: em 5 segundos dá para entender o que você faz, para quem e como falar com você? Se não dá, o problema não é divulgação. É estrutura." },
      { titulo: "O que sai pronto", texto: "Site institucional em 3 semanas: domínio, segurança e hospedagem configurados; botão de WhatsApp e formulário; versão celular revisada; nota de velocidade acima de 90 no teste do Google; Search Console configurado; organizado para Google e para as IAs desde o primeiro dia, com revisão humana do que a IA gera." },
      { titulo: "Prova em casa primeiro", texto: "O site da própria One Thank Digital tem PageSpeed 97 no celular e SEO 100, medido em 23/11/2026. São 11 sites ativos entregues para jurídico, financeiro, saúde e outros segmentos do ABC. A gente testa em casa antes de vender para você." },
      { titulo: "Para quem é em São Bernardo", texto: "Indústrias e fornecedores da região do ABC, escritórios contábeis e de advocacia, clínicas e prestadores B2B que precisam ser encontrados, escolhidos e atendidos — não só \"ter um site\"." }
    ],
    links: [
      { href: "/servicos/criacao-de-sites/", texto: "CRIAÇÃO DE SITES" },
      { href: "/atendimento/sao-bernardo-do-campo/", texto: "ATENDIMENTO EM SÃO BERNARDO" },
      { href: "/cases/", texto: "PORTFÓLIO" }
    ],
    faqs: [
      { q: "Em quanto tempo o site fica pronto?", a: "Institucional em 3 semanas; com blog ou área de membros, até 6 semanas." },
      { q: "O site já vem pronto para o Google?", a: "Sim: estrutura de busca, velocidade e Search Console desde o primeiro dia. Posicionamento consistente é trabalho de SEO, com sinais em 60–90 dias." },
      { q: "Preciso de site se já tenho Instagram e WhatsApp?", a: "Instagram é vitrine alugada; site é o endereço que o Google e a IA citam e que você controla." }
    ],
    ctaTexto: "Não sabe se o seu site <em>ajuda ou atrapalha?</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Criação de sites em São Bernardo do Campo",
    cidade: "São Bernardo do Campo"
  },
  {
    path: "/servicos/google-meu-negocio/sao-caetano-do-sul/",
    tipo: "servico-cidade",
    nomeCurto: "Google Meu Negócio em São Caetano",
    rotuloRodape: "Google Meu Negócio em São Caetano",
    titulo: "Google Meu Negócio em São Caetano do Sul | Os 3 do Mapa — One Thank Digital",
    descricao: "Em São Caetano, quem aparece nos 3 primeiros do mapa leva o cliente. Perfil completo, avaliações com rotina e publicação semanal, sem comprar avaliação. Diagnóstico gratuito.",
    label: "Google Meu Negócio · São Caetano do Sul",
    h1: "Google Meu Negócio em São Caetano do Sul: entre os três que o cliente vê",
    intro: "São Caetano é pequena, densa e exigente: o cliente compara antes de sair de casa. Na busca \"clínica em São Caetano\" ou \"contador perto de mim\", o mapa mostra três empresas com nota, fotos e horário. Quem está fora dos três disputa o resto — ou nem é visto.",
    secoes: [
      { titulo: "Reputação decide em cidade pequena", texto: "Com distância parecida para todo mundo, o que separa é reputação: nota, quantidade e recência das avaliações, e se a empresa responde. Perfil com avaliação nova toda semana e resposta em até 24 horas passa o sinal de empresa viva que o Google premia." },
      { titulo: "O que a gente faz no seu perfil", texto: "Categorias e serviços um a um, descrição com a linguagem que o cliente busca, fotos reais da fachada e da equipe, horário incluindo feriados, rotina ética de pedidos de avaliação, publicação semanal e relatório mensal de ligações, rotas e cliques." },
      { titulo: "Para quem é em São Caetano", texto: "Clínicas, escritórios de contabilidade e advocacia, prestadores e comércio de serviço que vive de cliente do bairro e da cidade vizinha. Atendimento online ou presencial a partir de Santo André, a poucos minutos daqui." },
      { titulo: "Prazo honesto", texto: "Primeiros resultados entre 4 e 8 semanas. Sem comprar avaliação, sem filtrar cliente insatisfeito, sem promessa de primeiro lugar." }
    ],
    links: [
      { href: "/servicos/google-meu-negocio/", texto: "GOOGLE MEU NEGÓCIO" },
      { href: "/atendimento/sao-caetano-do-sul/", texto: "ATENDIMENTO EM SÃO CAETANO" },
      { href: "/guia/google-meu-negocio/", texto: "GUIA DE GOOGLE MEU NEGÓCIO" }
    ],
    faqs: [
      { q: "Minha empresa é pequena, consigo competir?", a: "Sim. No mapa, perfil bem cuidado de empresa menor passa na frente de empresa maior com perfil abandonado." },
      { q: "Vocês respondem as avaliações por mim?", a: "A gente monta a rotina e os modelos; respostas com a sua voz, inclusive para crítica, em até 24 horas úteis." },
      { q: "Serve para quem atende em domicílio?", a: "Serve: área de atendimento configurada sem expor endereço residencial, conforme a regra do Google." }
    ],
    ctaTexto: "Compare seu perfil com <em>os 3 primeiros do mapa em São Caetano.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Google Meu Negócio em São Caetano do Sul",
    cidade: "São Caetano do Sul"
  },
  {
    path: "/servicos/automacao-digital/santo-andre/",
    tipo: "servico-cidade",
    nomeCurto: "Automação no WhatsApp em Santo André",
    rotuloRodape: "Automação no WhatsApp em Santo André",
    titulo: "Automação no WhatsApp em Santo André | IA que Responde na Hora — One Thank Digital",
    descricao: "Seu escritório em Santo André fecha às 18h; o atendimento, não. IA na API oficial da Meta responde, agenda e registra no CRM, com limite claro e gente assumindo quando precisa.",
    label: "Automação no WhatsApp · Santo André",
    h1: "Automação no WhatsApp em Santo André: quem responde primeiro, fecha primeiro",
    intro: "21h de uma sexta em Santo André: \"Vocês atendem sábado?\" Quem responde na hora agenda o cliente. Quem responde na segunda perdeu — e nem sabe que perdeu. A maioria das empresas não perde cliente por preço. Perde por demora.",
    secoes: [
      { titulo: "Como funciona", texto: "Agente de IA na API oficial da Meta atende WhatsApp, Instagram, Messenger, e-mail e site: entende o pedido, agenda, registra no CRM com resumo da conversa. De manhã, sua equipe encontra tudo organizado, com cada contato na etapa certa do funil." },
      { titulo: "Limite claro, sem robô frio", texto: "A IA não dá orientação jurídica, contábil ou médica, não passa preço e não negocia. Quando a conversa precisa de gente, gente assume, com o histórico na tela. Automação aqui é velocidade e organização, não substituir sua equipe." },
      { titulo: "Para quem é em Santo André", texto: "Advocacia, contabilidade, clínicas e prestadores B2B do Centro ao Campestre que recebem pedido fora do horário e não podem deixar lead esfriar. Implantação em 2 a 4 semanas, com treinamento da equipe. Custo de terceiros explicado antes: a Meta cobra por modelos aprovados, e responder dentro de 24 horas não tem cobrança da Meta." },
      { titulo: "Quer testar antes?", texto: "O OneHub, nosso CRM com IA que responde em menos de 3 segundos, tem 14 dias assistidos grátis, sem cartão. Dá para sentir a diferença antes de implantar a automação completa." }
    ],
    links: [
      { href: "/servicos/automacao-digital/", texto: "AUTOMAÇÃO E CRM" },
      { href: "/onehub/", texto: "ONEHUB" },
      { href: "/guia/automacao-digital/", texto: "GUIA DE AUTOMAÇÃO DIGITAL" }
    ],
    faqs: [
      { q: "Automação deixa o atendimento impessoal?", a: "Não, se tiver limite: a IA resolve o primeiro contato e o agendamento; conversa de verdade continua com a sua equipe." },
      { q: "Preciso trocar meu número?", a: "Não. O atendimento roda no número oficial da empresa, pela API oficial da Meta." },
      { q: "Em quanto tempo implanta?", a: "De 2 a 4 semanas, incluindo canais, CRM, agenda e treinamento." }
    ],
    ctaTexto: "Descubra quantos leads sua estrutura <em>perde fora do horário.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Automação no WhatsApp em Santo André",
    cidade: "Santo André"
  }
,
  // Lote 2 (paginas-servico-cidade-lote2.md): entram no ar na data de publicaEm (build diário das 08:00)
  {
    path: "/servicos/google-meu-negocio/sao-bernardo-do-campo/",
    tipo: "servico-cidade",
    publicaEm: "2027-01-06",
    nomeCurto: "Google Meu Negócio em São Bernardo",
    rotuloRodape: "Google Meu Negócio em São Bernardo",
    titulo: "Google Meu Negócio em São Bernardo do Campo | One Thank Digital",
    descricao: "Em São Bernardo, o mapa mostra quem está perto e bem cuidado. Perfil completo, área de atendimento certa e avaliações com rotina, sem comprar avaliação.",
    label: "Google Meu Negócio · São Bernardo do Campo",
    h1: "Google Meu Negócio em São Bernardo do Campo: apareça no bairro onde o cliente está",
    intro: "Quem mora no Rudge Ramos e procura \"dentista perto de mim\" não atravessa a cidade até o Centro. São Bernardo é grande, e o Google sabe disso: mostra primeiro quem está perto de quem pesquisa e tem o perfil mais bem cuidado. Se o seu perfil só existe, mas não trabalha, o cliente do bairro vizinho escolhe outro.",
    secoes: [
      {
        titulo: "Cidade grande, mapa por bairro",
        texto: "Do Centro ao Baeta Neves, da Assunção ao Riacho Grande, cada pesquisa olha um raio diferente. Distância você não muda. O que muda é o resto: categoria certa, serviços cadastrados um a um, área de atendimento bem definida para quem vai até o cliente e um perfil ativo, que o Google enxerga como empresa viva."
      },
      {
        titulo: "O que a gente faz no seu perfil",
        texto: "Categorias, serviços e descrição completos; endereço e pino conferidos; área de atendimento por bairro para quem atende fora; fotos reais; rotina ética de pedidos de avaliação; resposta a todas as avaliações; publicação semanal e relatório mensal com ligações, rotas e cliques."
      },
      {
        titulo: "Para quem é em São Bernardo",
        texto: "Clínicas, escritórios de contabilidade e advocacia, oficinas, assistências técnicas e prestadores que atendem em casa ou na empresa do cliente. Atendimento online ou presencial a partir de Santo André, cidade vizinha. Você fala com quem executa."
      },
      {
        titulo: "Prazo honesto",
        texto: "Primeiros resultados entre 4 e 8 semanas de rotina consistente. Sem comprar avaliação, sem filtrar cliente e sem promessa de primeiro lugar."
      }
    ],
    links: [
      {
        href: "/servicos/google-meu-negocio/",
        texto: "GOOGLE MEU NEGÓCIO"
      },
      {
        href: "/atendimento/sao-bernardo-do-campo/",
        texto: "ATENDIMENTO EM SÃO BERNARDO"
      },
      {
        href: "/guia/google-meu-negocio/",
        texto: "GUIA DE GOOGLE MEU NEGÓCIO"
      }
    ],
    faqs: [
      {
        q: "Atendo na casa do cliente. Preciso mostrar meu endereço?",
        a: "Não. O perfil pode funcionar com área de atendimento, sem expor o endereço, conforme a regra do Google."
      },
      {
        q: "Tenho duas unidades em São Bernardo. Faço um perfil só?",
        a: "Um perfil por endereço real que recebe cliente. Cada unidade com seu horário, suas fotos e suas avaliações."
      },
      {
        q: "Quanto tempo leva para aparecer?",
        a: "Primeiros sinais entre 4 e 8 semanas, com rotina de avaliações e publicações."
      }
    ],
    ctaTexto: "Veja quem aparece no mapa do seu bairro <em>e por quê.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Google Meu Negócio em São Bernardo do Campo",
    cidade: "São Bernardo do Campo"
  },
  {
    path: "/servicos/google-meu-negocio/diadema/",
    tipo: "servico-cidade",
    publicaEm: "2027-01-13",
    nomeCurto: "Google Meu Negócio em Diadema",
    rotuloRodape: "Google Meu Negócio em Diadema",
    titulo: "Google Meu Negócio em Diadema | One Thank Digital",
    descricao: "Em Diadema, cliente e comprador procuram no mapa antes de ligar. Perfil completo e ativo para oficinas, clínicas, comércio e fornecedores, sem comprar avaliação.",
    label: "Google Meu Negócio · Diadema",
    h1: "Google Meu Negócio em Diadema: quem procura no mapa encontra você",
    intro: "Na Piraporinha, no Eldorado ou no Centro, a cena se repete: alguém precisa de uma oficina, de uma clínica ou de um fornecedor, abre o mapa e liga para o primeiro que parece confiável. Diadema tem muita empresa boa que não aparece. Não por falta de qualidade, mas porque o perfil está incompleto, sem fotos e sem avaliação recente.",
    secoes: [
      {
        titulo: "Não é só para loja de rua",
        texto: "Fornecedor, prestador industrial e distribuidor que recebe cliente ou retirada também pode ter perfil, e o comprador da região procura assim: serviço e cidade, direto no mapa. Um perfil com serviços cadastrados, fotos da estrutura e horário certo passa confiança antes do primeiro telefonema."
      },
      {
        titulo: "O que a gente faz no seu perfil",
        texto: "Categoria principal e secundárias corretas; cada serviço com descrição curta; fotos reais da fachada, da equipe e da operação; horário com feriados; rotina de pedidos de avaliação após cada atendimento; resposta a todas as avaliações; publicação semanal e relatório mensal de ligações, rotas e cliques."
      },
      {
        titulo: "Para quem é em Diadema",
        texto: "Oficinas e serviços automotivos, clínicas e consultórios, comércio de bairro, prestadores e pequenas indústrias que atendem empresas da região. Atendimento online ou presencial a partir de Santo André, a poucos minutos daqui."
      },
      {
        titulo: "Prazo honesto",
        texto: "Primeiros resultados entre 4 e 8 semanas. Avaliação e atividade são sinais que o Google lê com o tempo. Sem promessa de primeiro lugar."
      }
    ],
    links: [
      {
        href: "/servicos/google-meu-negocio/",
        texto: "GOOGLE MEU NEGÓCIO"
      },
      {
        href: "/atendimento/diadema/",
        texto: "ATENDIMENTO EM DIADEMA"
      },
      {
        href: "/insights/perfil-google-suspenso-como-recuperar/",
        texto: "PERFIL DO GOOGLE SUSPENSO"
      }
    ],
    faqs: [
      {
        q: "Minha empresa vende para outras empresas. Faz sentido ter perfil?",
        a: "Faz, se ela recebe cliente ou retirada no endereço. O comprador da região também pesquisa no mapa antes de pedir cotação."
      },
      {
        q: "Meu perfil foi criado por outra pessoa e perdi o acesso. Tem jeito?",
        a: "Tem. O Google tem um processo para pedir a propriedade do perfil, e a gente conduz esse pedido com você."
      },
      {
        q: "Posso colocar palavras-chave no nome do perfil?",
        a: "Não. Nome com palavra-chave é um dos motivos mais comuns de suspensão. A relevância vem da categoria, dos serviços e da descrição."
      }
    ],
    ctaTexto: "Descubra por que o cliente de Diadema <em>liga para o concorrente.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Google Meu Negócio em Diadema",
    cidade: "Diadema"
  },
  {
    path: "/servicos/criacao-de-sites/santo-andre/",
    tipo: "servico-cidade",
    publicaEm: "2026-12-30",
    nomeCurto: "Criação de sites em Santo André",
    rotuloRodape: "Sites em Santo André",
    titulo: "Criação de Sites em Santo André | One Thank Digital",
    descricao: "Site profissional em Santo André, feito por quem atende no Centro da cidade: rápido no celular, com WhatsApp, pronto para Google e IAs. Institucional em 3 semanas.",
    label: "Criação de sites · Santo André",
    h1: "Criação de sites em Santo André: feito aqui, por quem você encontra pessoalmente",
    intro: "O cliente que vai contratar um contador no Bairro Jardim ou um advogado no Centro pesquisa antes. Abre o seu site no celular, entre uma reunião e outra, e decide em segundos se liga ou volta para o Google. Se o site é antigo, lento ou não diz o que você faz, a decisão já foi tomada, e não foi a seu favor.",
    secoes: [
      {
        titulo: "Site é a primeira reunião",
        texto: "Antes de falar com você, o cliente já leu o seu site. Ele procura três respostas: o que você faz, se faz para alguém como ele e como falar com você. Um site que responde isso rápido, no celular, vale mais do que um site bonito que ninguém entende."
      },
      {
        titulo: "O que você recebe",
        texto: "Site institucional em 3 semanas, ou até 6 com blog ou área de membros. Domínio, segurança e hospedagem configurados; WhatsApp e formulário; versão celular revisada; nota de velocidade acima de 90 no teste do Google; Search Console configurado; estrutura pronta para o Google e para as IAs, com revisão humana de tudo o que a IA ajuda a produzir."
      },
      {
        titulo: "Escritório na cidade, reunião olho no olho",
        texto: "A One Thank Digital fica na Rua Monte Casseros, 281, no Centro de Santo André. Você pode acompanhar o projeto por reunião online ou presencial, com quem executa. O nosso próprio site é a prova: nota 97 de velocidade no celular e 100 de SEO no teste do Google."
      },
      {
        titulo: "Para quem é em Santo André",
        texto: "Escritórios de contabilidade e advocacia, clínicas e consultórios, prestadores e empresas B2B que precisam passar seriedade no primeiro contato. Para advocacia, o conteúdo segue as regras de publicidade da OAB."
      }
    ],
    links: [
      {
        href: "/servicos/criacao-de-sites/",
        texto: "CRIAÇÃO DE SITES"
      },
      {
        href: "/cases/",
        texto: "PORTFÓLIO"
      },
      {
        href: "/contato/",
        texto: "CONTATO EM SANTO ANDRÉ"
      }
    ],
    faqs: [
      {
        q: "Vocês fazem reunião presencial em Santo André?",
        a: "Sim. O escritório fica no Centro, e as reuniões são agendadas. O acompanhamento do dia a dia também pode ser online ou pelo WhatsApp."
      },
      {
        q: "Meu site é antigo. Dá para aproveitar o domínio e o conteúdo?",
        a: "Sim. O domínio continua o mesmo, e o conteúdo que funciona é reaproveitado, com os endereços antigos redirecionados para não perder o que o Google já conhece."
      },
      {
        q: "Em quanto tempo fica pronto?",
        a: "Institucional em 3 semanas; com blog ou área de membros, até 6 semanas."
      }
    ],
    ctaTexto: "Descubra se o seu site está <em>ganhando ou perdendo clientes.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Criação de sites em Santo André",
    cidade: "Santo André"
  },
  {
    path: "/servicos/criacao-de-sites/sao-caetano-do-sul/",
    tipo: "servico-cidade",
    publicaEm: "2027-01-13",
    nomeCurto: "Criação de sites em São Caetano",
    rotuloRodape: "Sites em São Caetano do Sul",
    titulo: "Criação de Sites em São Caetano do Sul | One Thank Digital",
    descricao: "Em São Caetano, o cliente lê a avaliação e depois abre o site. Site rápido, claro e ligado ao seu perfil do Google, para confirmar a confiança. Institucional em 3 semanas.",
    label: "Criação de sites · São Caetano do Sul",
    h1: "Criação de sites em São Caetano do Sul: o site que confirma o que a avaliação promete",
    intro: "Em São Caetano, a escolha começa no mapa e termina no site. A paciente vê a clínica bem avaliada no Santa Paula, toca em \"site\" e procura especialidades, convênios e como agendar. Se a página demora, está desatualizada ou não tem essas respostas, a nota boa não basta: ela volta e toca no próximo.",
    secoes: [
      {
        titulo: "Avaliação traz, site convence",
        texto: "O perfil do Google traz a visita. O site fecha a confiança: mostra quem atende, o que faz, como funciona e como marcar. Os dois precisam dizer a mesma coisa, com o mesmo endereço, horário e telefone. Informação diferente entre site e perfil confunde o cliente e o Google."
      },
      {
        titulo: "O que você recebe",
        texto: "Site institucional em 3 semanas, ou até 6 com blog ou área de membros. Página para cada serviço ou especialidade, botão de WhatsApp e agendamento, versão celular revisada, nota de velocidade acima de 90 no teste do Google, Search Console configurado e dados organizados para o Google e para as IAs."
      },
      {
        titulo: "Para quem é em São Caetano",
        texto: "Clínicas e consultórios, escritórios de contabilidade e advocacia, estúdios e prestadores de serviço que atendem um público que pesquisa, compara e lê antes de decidir. Atendimento online ou presencial a partir de Santo André, cidade vizinha."
      }
    ],
    links: [
      {
        href: "/servicos/criacao-de-sites/",
        texto: "CRIAÇÃO DE SITES"
      },
      {
        href: "/atendimento/sao-caetano-do-sul/",
        texto: "ATENDIMENTO EM SÃO CAETANO"
      },
      {
        href: "/cases/",
        texto: "PORTFÓLIO"
      }
    ],
    faqs: [
      {
        q: "Já tenho um perfil bem avaliado. Preciso de site?",
        a: "O perfil mostra que você é bem avaliado; o site mostra por quê. É nele que o cliente confere serviços, equipe e forma de agendar, e é ele que o Google e as IAs usam para entender o que você faz."
      },
      {
        q: "O site pode ter agendamento online?",
        a: "Pode: botão de WhatsApp, formulário ou link para a agenda que você já usa."
      },
      {
        q: "Em quanto tempo fica pronto?",
        a: "Institucional em 3 semanas; com blog ou área de membros, até 6 semanas."
      }
    ],
    ctaTexto: "Veja se o seu site confirma <em>ou derruba a sua boa avaliação.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Criação de sites em São Caetano do Sul",
    cidade: "São Caetano do Sul"
  },
  {
    path: "/servicos/automacao-digital/sao-bernardo-do-campo/",
    tipo: "servico-cidade",
    publicaEm: "2027-01-06",
    nomeCurto: "Automação no WhatsApp em São Bernardo",
    rotuloRodape: "Automação no WhatsApp em São Bernardo",
    titulo: "Automação no WhatsApp em São Bernardo do Campo | One Thank Digital",
    descricao: "Pedido de cotação no WhatsApp não pode esperar o vendedor voltar. IA na API oficial da Meta responde, organiza no CRM e passa para a equipe com o histórico.",
    label: "Automação no WhatsApp · São Bernardo do Campo",
    h1: "Automação no WhatsApp em São Bernardo do Campo: nenhuma cotação esquecida no celular",
    intro: "7h10 em São Bernardo: o comprador de uma indústria manda \"Vocês fazem essa peça? Preciso de orçamento até amanhã\". O vendedor só vê às 10h, entre outras quarenta mensagens. Quando responde, o comprador já recebeu duas propostas. Em B2B, quem organiza o pedido primeiro sai na frente.",
    secoes: [
      {
        titulo: "Cada pedido vira oportunidade no CRM",
        texto: "Agente de IA na API oficial da Meta recebe a mensagem, entende o pedido, coleta os dados da cotação e registra no CRM com o resumo da conversa. A equipe comercial abre o painel e vê cada oportunidade na etapa certa, com responsável e próximo passo. Nada fica perdido no celular de um vendedor."
      },
      {
        titulo: "A IA organiza, a equipe vende",
        texto: "A IA não passa preço, não negocia e não promete prazo de entrega. Ela faz o primeiro atendimento, junta as informações e chama a pessoa certa. Quando a conversa precisa de gente, gente assume, com todo o histórico na tela."
      },
      {
        titulo: "Para quem é em São Bernardo",
        texto: "Indústrias, distribuidores e fornecedores que recebem pedidos de cotação pelo WhatsApp, além de escritórios e clínicas com muito contato fora do horário. Implantação em 2 a 4 semanas, com treinamento da equipe. Custo de terceiros explicado antes: a Meta cobra por modelos aprovados, e responder dentro de 24 horas não tem cobrança da Meta."
      }
    ],
    links: [
      {
        href: "/servicos/automacao-digital/",
        texto: "AUTOMAÇÃO E CRM"
      },
      {
        href: "/atendimento/sao-bernardo-do-campo/",
        texto: "ATENDIMENTO EM SÃO BERNARDO"
      },
      {
        href: "/onehub/",
        texto: "ONEHUB"
      }
    ],
    faqs: [
      {
        q: "Vários vendedores podem atender no mesmo número?",
        a: "Sim. O atendimento roda no número oficial da empresa, e cada conversa vai para o responsável certo, com histórico."
      },
      {
        q: "A IA consegue mandar orçamento?",
        a: "Não. Ela coleta os dados do pedido e passa para a equipe montar a proposta. Preço e negociação ficam com quem vende."
      },
      {
        q: "Em quanto tempo implanta?",
        a: "De 2 a 4 semanas, incluindo canais, CRM e treinamento."
      }
    ],
    ctaTexto: "Descubra quantas cotações sua empresa <em>perde por demora.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "Automação no WhatsApp em São Bernardo do Campo",
    cidade: "São Bernardo do Campo"
  },
  {
    path: "/servicos/seo-trafego-organico/santo-andre/",
    tipo: "servico-cidade",
    publicaEm: "2026-12-30",
    nomeCurto: "SEO e busca por IA em Santo André",
    rotuloRodape: "SEO e busca por IA em Santo André",
    titulo: "SEO e busca por IA em Santo André | One Thank Digital",
    descricao: "Apareça no Google e nas respostas do ChatGPT, Gemini e Perplexity quando procuram seu serviço em Santo André, sem depender de anúncio. Primeiros sinais em 60 a 90 dias.",
    label: "SEO e busca por IA · Santo André",
    h1: "SEO e busca por IA em Santo André: seja a empresa que o Google e a IA indicam",
    intro: "\"Qual escritório de contabilidade em Santo André atende empresa de serviço?\" Essa pergunta hoje vai para o Google e também para o ChatGPT. A resposta cita poucas empresas, com nome e motivo. Se o seu site não dá à IA o que ela precisa para entender você, ela indica o concorrente, mesmo que você seja melhor.",
    secoes: [
      {
        titulo: "Anúncio é aluguel, SEO é imóvel próprio",
        texto: "Quando o anúncio para, a visita para junto. Uma página bem posicionada continua trazendo cliente mês após mês. Para quem depende de busca \"serviço + Santo André\", o orgânico é o canal que não some no dia seguinte ao último pagamento."
      },
      {
        titulo: "O que faz a IA citar uma empresa",
        texto: "Páginas que respondem perguntas reais do cliente de forma direta, dados da empresa organizados para o Google e as IAs lerem, e as mesmas informações no site, no perfil do Google e nas redes. É o que a gente monta: base técnica corrigida, páginas para as buscas certas do seu segmento e relatório mensal com a evolução."
      },
      {
        titulo: "Para quem é em Santo André",
        texto: "Escritórios de contabilidade e advocacia, clínicas e empresas B2B da cidade que querem ser encontrados por quem pesquisa com calma e decide com base no que lê. Atendimento online ou presencial, no nosso escritório do Centro."
      },
      {
        titulo: "Prazo honesto",
        texto: "Primeiros sinais entre 60 e 90 dias. Resultado consistente entre 4 e 6 meses de trabalho contínuo. Ninguém sério garante primeiro lugar: o que a gente garante é o trabalho e a transparência mês a mês."
      }
    ],
    links: [
      {
        href: "/servicos/seo-trafego-organico/",
        texto: "SEO E BUSCA POR IA"
      },
      {
        href: "/insights/como-aparecer-no-chatgpt-e-na-ia-do-google/",
        texto: "COMO APARECER NO CHATGPT"
      },
      {
        href: "/guia/seo-trafego-organico/",
        texto: "GUIA DE SEO"
      }
    ],
    faqs: [
      {
        q: "SEO ainda vale a pena com a IA respondendo tudo?",
        a: "Vale mais. A IA monta a resposta a partir de sites que ela consegue ler e confiar. Sem SEO, sua empresa não entra na conta."
      },
      {
        q: "Preciso escrever artigos toda semana?",
        a: "Não necessariamente. Primeiro vêm as páginas de serviço certas e a base técnica. Conteúdo entra para responder as dúvidas que o seu cliente pesquisa."
      },
      {
        q: "Vocês garantem primeiro lugar?",
        a: "Não. Quem decide a ordem é o Google. A gente garante o trabalho que leva até lá e o relatório mensal com as posições."
      }
    ],
    ctaTexto: "Descubra se a sua empresa aparece <em>quando perguntam por ela.</em>",
    ctaSub: "Diagnóstico gratuito: 20 perguntas, 3 minutos.",
    servicoNome: "SEO e busca por IA em Santo André",
    cidade: "Santo André"
  }
];

// Página com publicaEm só existe (rota, sitemap, rodapé, links) a partir dessa data
const publicada = (l) => !l.publicaEm || l.publicaEm <= new Date().toISOString().slice(0, 10);
export const landings = [...SEGMENTOS, ...CIDADES, ...SERVICOS_CIDADE].filter(publicada);
export const segmentos = SEGMENTOS;
export const cidades = CIDADES;
export const servicosCidade = SERVICOS_CIDADE.filter(publicada);

export const getLanding = (pathname) => {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return landings.find((l) => l.path === p) || null;
};

// Links para artigos agendados só aparecem a partir da data de publicação
export const linkPublicado = (link) =>
  !link.publicaEm || link.publicaEm <= new Date().toISOString().slice(0, 10);
