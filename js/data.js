// Dados dos projetos e tecnologias do portfólio.
// A estrutura é reutilizável: para adicionar um projeto, basta incluir um novo objeto em "projects".

const projects = [
  {
    index: "01",
    title: "Automação de Ordens de Serviço",
    shortDescription: "Automação + IA",
    description: "Automação desenvolvida com n8n para processar ordens de serviço, utilizar Inteligência Artificial na geração e validação de respostas e organizar os resultados de forma automatizada.",
    objective: "Automatizar o tratamento e a validação de ordens de serviço, reduzindo tarefas manuais e organizando o fluxo de atendimento.",
    tech: ["n8n", "IA", "GPT", "Google Sheets", "JavaScript", "APIs"],
    features: ["Processamento de ordens de serviço", "Geração de respostas com IA", "Validação automática das respostas", "Organização dos resultados em planilha"],
    link: "https://github.com/emanuelekm/Automacao_N8N.git",
    demo: null,
    image: "assets/automacao.webp",
    // Ordem fixa da galeria: visão geral → entrada → processamento → IA → validação → resultados → saída.
    gallery: [
      "assets/project_n8n/01-workflow-n8n.webp",            // fluxo completo
      "assets/project_n8n/02-planilha-google-sheets.webp",  // dados de entrada
      "assets/project_n8n/03-get-rows-in-sheet.webp",       // leitura da planilha
      "assets/project_n8n/04-ia-agent.webp",                // agente de IA
      "assets/project_n8n/05-code-javascript.webp",         // processamento em JavaScript
      "assets/project_n8n/06-if.webp",                      // decisão do fluxo
      "assets/project_n8n/07-validacao.webp",               // validação
      "assets/project_n8n/08-codigo-completo.webp",         // código completo
      "assets/project_n8n/09-mensagem-gerada-ia.webp",      // resposta gerada
      "assets/project_n8n/10-resposta-falso.webp",          // resultado rejeitado
      "assets/project_n8n/11-resultado-demonstracao.webp",  // resultado da execução
      "assets/project_n8n/12-mensagem-enviada-email.webp"   // envio final
    ],
  },
  {
    index: "02",
    title: "Dashboard de Análise de Defeitos de Embalagens",
    shortDescription: "Dados + BI",
    description: "Dashboard desenvolvido em Power BI para análise de resultados, identificação de níveis de defeitos e acompanhamento de indicadores relacionados a processos de pesquisa e desenvolvimento.",
    objective: "Transformar resultados de inspeções em indicadores visuais que facilitem a análise de qualidade e o acompanhamento de processos.",
    tech: ["Power BI", "DAX", "Power Query", "SQL", "Azure Database"],
    features: ["Análise de resultados", "Identificação de níveis de defeitos", "Indicadores de qualidade", "Acompanhamento de dados de P&D"],
    link: "https://github.com/emanuelekm/packaging_quality_analytics.git",
    demo: null,
    image: "assets/powerbi.webp",
    // Ordem fixa da galeria: visão principal do dashboard.
    // Novas capturas podem ser adicionadas ao final desta lista sem depender da ordem da pasta.
    gallery: [
      "assets/powerbi.webp" // visão principal do dashboard
    ],
  },
  {
    index: "03",
    title: "Sistema de Gerenciamento de Bibliotecas",
    shortDescription: "Sistema Desktop",
    description: "Sistema desenvolvido em C# com Windows Forms e MySQL para automatizar o gerenciamento de uma biblioteca, permitindo o controle de usuários, empréstimos, devoluções e informações dos livros.",
    objective: "Desenvolver uma aplicação completa para praticar programação orientada a objetos, integração com banco de dados, controle de acesso e desenvolvimento de sistemas desktop.",
    tech: ["C#", "Windows Forms", "MySQL"],
    features: [
      "Cadastro e gerenciamento de livros",
      "Controle de usuários",
      "Controle de empréstimos e devoluções",
      "Perfis de Administrador e Leitor",
      "Gerenciamento de sessões",
      "Geração de relatórios em PDF"
    ],
    link: "https://github.com/emanuelekm/GerenciamentoBiblioteca.git",
    demo: null,
    image: "assets/gerenciamento.webp",
    // Ordem fixa da galeria: acesso → tela principal → gerenciamento → banco → identidade do sistema.
    gallery: [
      "assets/project_biblioteca/01-login.webp",          // login
      "assets/project_biblioteca/02-inicio-admin.webp",   // painel inicial do administrador
      "assets/project_biblioteca/03-alterar-acervo.webp", // gerenciamento do acervo
      "assets/project_biblioteca/04-banco-relacao.webp",  // relação do banco de dados
      "assets/project_biblioteca/05-librarium-logo.webp", // Librarium
      "assets/project_biblioteca/06-logo-card.webp"       // identidade visual
    ],
  },
  {
    index: "04",
    title: "Controle Financeiro Pessoal",
    shortDescription: "Web App + Finanças",
    description: "Aplicação web de finanças pessoais desenvolvida em dupla com React, TypeScript e Supabase, para controlar receitas, despesas, cartões de crédito, investimentos e o faturamento como MEI em um só lugar.",
    objective: "Substituir uma planilha de controle financeiro por um sistema com login, regras de cálculo testadas e proteção dos dados, aplicando boas práticas de segurança em uma aplicação com informações sensíveis.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Recharts", "Vitest", "GitHub Actions"],
    features: [
      "Lançamentos e contas fixas com previsto e realizado",
      "Cartões de crédito com faturas, parcelas e limite disponível",
      "Resumo mensal e painel com gráficos",
      "Carteira de investimentos com cotações automáticas e projeção",
      "Controle de faturamento e limite anual do MEI",
      "Avisos por e-mail, notificações e backup semanal criptografado",
      "Segurança: login, RLS no banco (cada pessoa só acessa os próprios dados) e chaves fora do código"
    ],
    link: "https://github.com/emanuelekm/financas-site",
    // Sem link para o site no ar: o app guarda dados financeiros reais.
    // Nos prints, todos os valores em R$ e percentuais foram desfocados antes de entrar aqui,
    // e a parte com nomes de bancos e saldos por conta foi cortada.
    demo: null,
    image: "assets/financas.webp",
    gallery: [
      "assets/project_financas/01-login.webp",   // tela de login
      "assets/project_financas/02-inicio.webp",  // painel inicial (valores ocultos)
      "assets/project_financas/03-lancar.webp",  // novo lançamento
      "assets/project_financas/04-resumo.webp",  // resumo mensal (valores ocultos)
      "assets/project_financas/05-ajustes.webp"  // cadastros e configurações
    ],
  },
];

const technologies = [
  { name: "C#", icon: "csharp" },
  { name: "Python", icon: "python" },
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "C/C++", icon: "cpp" },
  { name: "MySQL", icon: "mysql" },
  { name: "Power BI", icon: "powerbi" },
  { name: "GitHub", icon: "github" },
  { name: "JavaScript", icon: "javascript" },
  { name: "SQL", icon: "sql" },
  { name: "n8n", icon: "n8n" },
  { name: "VS Code", icon: "vscode" },
];
