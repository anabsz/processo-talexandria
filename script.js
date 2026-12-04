/* ==========================================================================
   TAlexandria — script.js
   1. Dados  2. Auxiliares  3. Renderização  4. Navegação  5. Menu mobile
   ========================================================================== */

/* ---------- 1. DADOS ---------- */

// [id, título, descrição, papéis, artefatos, práticas]
const ACTIVITIES = [
  ["A1","Observação das Necessidades do Projeto","Identificar e compreender as necessidades do projeto, analisando os requisitos, as funcionalidades desejadas e as demandas dos stakeholders e da equipe, de modo a orientar o planejamento das atividades.","Product Owner, Equipe de Desenvolvimento, Facilitador Ágil","Requisitos identificados, lista de necessidades, Product Backlog","Levantamento de requisitos, análise de necessidades, identificação de prioridades, comunicação com stakeholders"],
  ["A2","Planejamento da Sprint","No início de cada iteração, a equipe seleciona os itens prioritários do Product Backlog, detalha e estima as tarefas e define uma meta para a Sprint, gerando o Sprint Backlog.","Product Owner, Facilitador Ágil, Equipe de Desenvolvimento","Sprint Backlog, Meta da Sprint, estimativas","Sprint Planning, Planning Poker, Definição de Pronto (DoD), critérios de aceitação, timeboxing"],
  ["A3","Criação das Issues no GitHub Projects","Após o planejamento da Sprint, a equipe registra as tarefas no GitHub Projects, criando uma Issue para cada atividade planejada e organizando-as no quadro Kanban para acompanhar o andamento do trabalho.","Facilitador Ágil, Equipe de Desenvolvimento, Product Owner","GitHub Project, Issues, quadro Kanban, tarefas registradas","Gestão visual do trabalho, divisão de tarefas, acompanhamento do fluxo Kanban"],
  ["A4","Atribuição de Responsáveis pelas Issues","Após a criação das Issues, a equipe atribui cada tarefa ao respectivo membro por meio do campo Assignees do GitHub, definindo os responsáveis pela execução das atividades da Sprint.","Facilitador Ágil, Equipe de Desenvolvimento","Issues atribuídas, responsáveis definidos, GitHub Projects atualizado","Distribuição de tarefas, definição de responsabilidades, acompanhamento das atividades"],
  ["A5","Criação de Branches","Após a atribuição das Issues, cada membro cria uma branch específica para desenvolver sua tarefa, seguindo o padrão de nomenclatura definido pela equipe e mantendo a branch vinculada à Issue correspondente.","Equipe de Desenvolvimento","Branches individuais, repositório Git, Issues vinculadas","Padronização de nomenclatura de branches, versionamento de código, associação entre branches e Issues, fluxo de branches adotado pela equipe"],
  ["A6","Recebimento das Issues","Cada membro da equipe acessa o GitHub Projects, consulta as Issues atribuídas ao seu usuário por meio do campo Assignees e analisa as descrições, os requisitos e os critérios de aceitação das tarefas sob sua responsabilidade.","Equipe de Desenvolvimento","Issues atribuídas, tarefas identificadas, critérios de aceitação","Comunicação da equipe, análise de requisitos, compreensão das tarefas, acompanhamento das responsabilidades"],
  ["A7","Desenvolvimento das Issues","Após receber e analisar a Issue, cada membro inicia o desenvolvimento da tarefa sob sua responsabilidade, utilizando a branch criada anteriormente e implementando as funcionalidades conforme os requisitos e critérios de aceitação definidos para a Sprint.","Equipe de Desenvolvimento","Código-fonte, branches atualizadas, commits, incremento de software","Desenvolvimento incremental, commits frequentes, versionamento de código, refatoração, padrões de código"],
  ["A8","Atualização do Status das Issues no GitHub Projects","Após concluir o desenvolvimento da tarefa, o membro atualiza o status da respectiva Issue no GitHub Projects, movimentando o cartão no quadro Kanban para indicar que a atividade está pronta para verificação e revisão.","Equipe de Desenvolvimento, Facilitador Ágil","Issues atualizadas, quadro Kanban atualizado","Gestão visual do trabalho, acompanhamento do progresso, atualização do fluxo Kanban"],
  ["A9","Verificação da Conclusão do Desenvolvimento","Verificar se o desenvolvimento da tarefa foi concluído conforme os requisitos e critérios de aceitação definidos para a Issue. Caso não esteja concluído, o membro retorna ao desenvolvimento; caso esteja, prossegue para a abertura de um Pull Request.","Equipe de Desenvolvimento","Issue desenvolvida, código-fonte, critérios de aceitação","Verificação de requisitos, acompanhamento das tarefas, validação do desenvolvimento"],
  ["A10","Abertura de Pull Request","Após a conclusão do desenvolvimento, o membro abre um Pull Request no GitHub, solicitando a integração das alterações realizadas em sua branch com a branch principal (main), para que o código seja revisado antes do merge.","Equipe de Desenvolvimento","Pull Request, branch de origem, branch de destino, alterações submetidas","Integração de código, revisão colaborativa, rastreabilidade das alterações"],
  ["A11","Solicitação de Revisão de Código","Após a abertura do Pull Request, o desenvolvedor solicita a revisão de outro membro da equipe, que analisa as alterações e verifica se o código atende aos padrões estabelecidos e aos requisitos da tarefa.","Desenvolvedor responsável, Revisor, Tech Lead (quando aplicável)","Pull Request, comentários de revisão, solicitação de aprovação ou alterações","Code Review, revisão por pares, padrões de código, feedback técnico"],
  ["A12","Verificação da Revisão de Código","Verificar o resultado da revisão realizada pelo revisor. Caso sejam identificados problemas ou solicitadas alterações, o desenvolvimento retorna para correção. Caso o código seja aprovado, o Pull Request é liberado para integração na branch principal.","Revisor, Equipe de Desenvolvimento","Pull Request aprovado ou alterações solicitadas, comentários de revisão","Validação de código, critérios de aprovação, revisão iterativa, controle de qualidade"],
  ["A13","Correção do Desenvolvimento","Quando a revisão identifica problemas ou solicita alterações, o desenvolvedor realiza as correções necessárias na mesma branch do Pull Request, atualizando o código e submetendo novos commits. Após as correções, solicita uma nova revisão.","Desenvolvedor responsável, Revisor","Código corrigido, commits atualizados, Pull Request atualizado","Refatoração, correção de código, commits incrementais, melhoria contínua"],
  ["A14","Merge na Branch Principal","Após a aprovação da revisão de código, o desenvolvedor ou responsável autorizado realiza o merge do Pull Request na branch principal (main), integrando as alterações ao código oficial do projeto.","Equipe de Desenvolvimento, Revisor, Tech Lead (quando aplicável)","Pull Request aprovado e integrado, branch main atualizada, código integrado","Integração de código, controle de versão, revisão de código, gerenciamento de branches"],
  ["A15","Conclusão da Issue","Após a realização do merge na branch principal (main), o responsável verifica se todas as alterações da tarefa foram integradas corretamente e encerra a Issue correspondente no GitHub, registrando sua conclusão.","Equipe de Desenvolvimento","Issue concluída, Pull Request integrado, registro de conclusão","Gerenciamento de Issues, rastreabilidade das tarefas, encerramento de atividades"],
  ["A16","Atualização do Status das Issues no GitHub Projects","Após o encerramento da Issue, a equipe atualiza seu status no GitHub Projects, movimentando o cartão para a coluna correspondente no quadro Kanban, de modo a representar a conclusão da tarefa e acompanhar o progresso geral da Sprint.","Equipe de Desenvolvimento, Facilitador Ágil","Issues atualizadas, quadro Kanban atualizado","Gestão visual do trabalho, acompanhamento do progresso, atualização do fluxo Kanban"],
  ["A17","Verificação da Conclusão das Atividades","Verificar se todas as tarefas previstas para a Sprint foram concluídas. Caso existam atividades ainda em desenvolvimento, elas retornam ao fluxo de desenvolvimento. Caso todas estejam concluídas e integradas à branch principal, a equipe prossegue para a exclusão das branches utilizadas.","Facilitador Ágil, Equipe de Desenvolvimento","Quadro Kanban, Issues concluídas, Sprint Backlog atualizado","Monitoramento do progresso, validação da conclusão das tarefas, acompanhamento do Sprint Backlog"],
  ["A18","Exclusão das Branches","Após a confirmação de que todas as atividades foram concluídas e integradas à branch principal, a equipe exclui as branches utilizadas no desenvolvimento, mantendo o repositório organizado e evitando o acúmulo de branches desnecessárias.","Equipe de Desenvolvimento","Repositório Git atualizado, branches removidas, branch main atualizada","Limpeza de branches, gerenciamento de repositório, organização do controle de versão"],
  ["A19","Retrospectiva da Sprint","Após a conclusão das atividades, a equipe realiza uma retrospectiva para avaliar o processo de desenvolvimento, identificar dificuldades, reconhecer práticas que funcionaram bem e definir ações de melhoria para as próximas Sprints.","Facilitador Ágil (conduz), Equipe de Desenvolvimento","Ata de retrospectiva, lista de ações de melhoria, registro de lições aprendidas","Retrospectiva (Start/Stop/Continue), melhoria contínua (Kaizen), identificação de impedimentos, ações mensuráveis"],
  ["A20","Análise de Pendências","Após a retrospectiva da Sprint, a equipe analisa o Product Backlog e os resultados da iteração, identificando atividades pendentes, requisitos ainda não implementados ou novas demandas que precisam ser consideradas no projeto.","Product Owner, Facilitador Ágil, Equipe de Desenvolvimento","Lista de pendências, Product Backlog atualizado, requisitos identificados","Análise de pendências, revisão do backlog, acompanhamento dos requisitos"],
  ["A21","Verificação de Pendências","Verificar se ainda existem tarefas pendentes ou novas demandas para o projeto. Caso não existam, o processo é encerrado. Caso existam, as atividades identificadas são encaminhadas para o planejamento de uma nova Sprint.","Product Owner, Facilitador Ágil, Equipe de Desenvolvimento","Lista de pendências, Product Backlog atualizado","Verificação de conclusão, análise do backlog, priorização de atividades"],
  ["A22","Planejamento de uma Nova Sprint","Quando são identificadas pendências ou novas demandas, a equipe inicia o planejamento de uma nova Sprint, selecionando e priorizando as tarefas do Product Backlog, definindo uma nova meta e organizando o trabalho para a próxima iteração.","Product Owner, Facilitador Ágil, Equipe de Desenvolvimento","Novo Sprint Backlog, Meta da Sprint, estimativas","Sprint Planning, Planning Poker, priorização do backlog, definição de metas"],
  ["A23","Organização das Tarefas dos Issues no GitHub Projects","Após o planejamento da nova Sprint, a equipe organiza as atividades no GitHub Projects, criando uma Issue para cada tarefa planejada e registrando-as no quadro Kanban. Em seguida, o fluxo retorna à atribuição de responsáveis para iniciar um novo ciclo de desenvolvimento.","Facilitador Ágil, Equipe de Desenvolvimento, Product Owner","GitHub Project, novas Issues, quadro Kanban atualizado, tarefas registradas","Gestão visual do trabalho, divisão de tarefas, organização das atividades, acompanhamento do fluxo Kanban"]
];

// [nome exibido, descrição, trecho usado para localizar o papel no campo "Papéis" das atividades]
const ROLES = [
  ["Product Owner", "Identifica as necessidades do projeto, prioriza o Product Backlog e participa do planejamento das Sprints e da análise de pendências.", "Product Owner"],
  ["Facilitador Ágil", "Participa do planejamento, do registro e da atribuição das Issues e do acompanhamento do quadro Kanban. Conduz a retrospectiva da Sprint.", "Facilitador Ágil"],
  ["Equipe de Desenvolvimento", "Estima e detalha as tarefas, recebe as Issues, desenvolve em branches, abre Pull Requests, integra na main e mantém o quadro atualizado.", "Equipe de Desenvolvimento"],
  ["Desenvolvedor responsável", "Solicita a revisão de código do Pull Request e faz as correções na mesma branch quando a revisão pede alterações.", "Desenvolvedor responsável"],
  ["Revisor", "Analisa as alterações do Pull Request, verifica padrões e requisitos da tarefa e aprova ou solicita mudanças.", "Revisor"],
  ["Tech Lead (quando aplicável)", "Participa da revisão de código e do merge na branch principal, quando aplicável.", "Tech Lead"]
];

// Artefatos consolidados. Cada item: [nome exibido, [variações em minúsculas, como no campo "Artefatos" das atividades]].
// Variações de estado (atualizado, novo, aprovado, integrado, origem/destino...) são absorvidas pelo artefato principal.
const ARTIFACT_GROUPS = [
  ["Requisitos e backlog", [
    ["Requisitos identificados", ["requisitos identificados"]],
    ["Lista de necessidades", ["lista de necessidades"]],
    ["Lista de pendências", ["lista de pendências"]],
    ["Product Backlog", ["product backlog", "product backlog atualizado"]]
  ]],
  ["Planejamento da Sprint", [
    ["Sprint Backlog", ["sprint backlog", "sprint backlog atualizado", "novo sprint backlog"]],
    ["Meta da Sprint", ["meta da sprint"]],
    ["Estimativas", ["estimativas"]],
    ["Critérios de aceitação", ["critérios de aceitação"]]
  ]],
  ["Quadro e Issues", [
    ["GitHub Project", ["github project", "github projects atualizado"]],
    ["Quadro Kanban", ["quadro kanban", "quadro kanban atualizado"]],
    ["Issues", ["issues", "novas issues", "issues atribuídas", "issues atualizadas", "issues vinculadas", "issue desenvolvida", "issue concluída", "issues concluídas"]],
    ["Tarefas registradas", ["tarefas registradas", "tarefas identificadas"]],
    ["Responsáveis definidos", ["responsáveis definidos"]],
    ["Registro de conclusão", ["registro de conclusão"]]
  ]],
  ["Código e repositório", [
    ["Repositório Git", ["repositório git", "repositório git atualizado"]],
    ["Branches", ["branches individuais", "branches atualizadas", "branches removidas"]],
    ["Branch main", ["branch main atualizada", "código integrado"]],
    ["Código-fonte", ["código-fonte", "código corrigido"]],
    ["Commits", ["commits", "commits atualizados"]],
    ["Incremento de software", ["incremento de software"]]
  ]],
  ["Pull Requests e revisão", [
    ["Pull Request", ["pull request", "pull request atualizado", "pull request aprovado e integrado", "pull request integrado", "pull request aprovado ou alterações solicitadas", "branch de origem", "branch de destino", "alterações submetidas"]],
    ["Comentários de revisão", ["comentários de revisão"]],
    ["Solicitação de aprovação ou alterações", ["solicitação de aprovação ou alterações"]]
  ]],
  ["Retrospectiva", [
    ["Ata de retrospectiva", ["ata de retrospectiva"]],
    ["Lista de ações de melhoria", ["lista de ações de melhoria"]],
    ["Registro de lições aprendidas", ["registro de lições aprendidas"]]
  ]]
];

/* ---------- 2. AUXILIARES ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const esc = (text) => text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const activityOrder = (id) => Number(id.slice(1));

const chipClass = "inline-block rounded-md bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary-800 hover:bg-primary-300";
const chip = (id) => `<a href="#${id.toLowerCase()}" class="${chipClass}">${id}</a>`;
const rangeChip = (run) => {
  const [first, last] = [run[0], run[run.length - 1]];
  return `<a href="#${first.toLowerCase()}" title="${first} a ${last}" class="${chipClass}">${first}–${last}</a>`;
};

// Ordena, remove repetidos e agrupa sequências de 3+ atividades em um único chip (A3–A6)
const chips = (ids) => {
  const sorted = [...new Set(ids)].sort((x, y) => activityOrder(x) - activityOrder(y));
  const runs = [];
  sorted.forEach((id) => {
    const run = runs[runs.length - 1];
    if (run && activityOrder(id) === activityOrder(run[run.length - 1]) + 1) run.push(id);
    else runs.push([id]);
  });
  const parts = runs.flatMap((run) => (run.length >= 3 ? [rangeChip(run)] : run.map(chip)));
  return `<span class="inline-flex flex-wrap gap-1.5 align-middle">${parts.join("")}</span>`;
};
const row = (label, value) =>
  `<div class="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4"><dt class="text-muted">${label}</dt><dd>${esc(value)}</dd></div>`;

/* ---------- 3. RENDERIZAÇÃO ---------- */

// 3.1 Atividades
$("#activities").innerHTML = ACTIVITIES.map(([id, title, desc, roles, arts, practices]) => `
  <li class="py-8">
    <article id="${id.toLowerCase()}" data-nav="${esc(title)}" class="grid gap-3 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
      <span class="h-fit w-fit rounded-md bg-secondary-500 px-2 py-1 text-sm font-medium text-white">${id}</span>
      <div class="min-w-0 space-y-4">
        <h3 class="text-lg font-medium text-ink">${esc(title)}</h3>
        <p class="max-w-[70ch] leading-relaxed">${esc(desc)}</p>
        <dl class="space-y-2 border-l-2 border-secondary-500 bg-secondary-50 py-3 pl-4 pr-3 text-sm leading-relaxed">
          ${row("Papéis", roles)}${row("Artefatos", arts)}${row("Práticas", practices)}
        </dl>
      </div>
    </article>
  </li>`).join("");

// 3.2 Tabela de papéis (atividades localizadas a partir do campo "Papéis")
const cell = "block px-4 py-1 before:block before:text-xs before:text-muted before:content-[attr(data-label)] md:table-cell md:py-4 md:align-top md:before:hidden";
$("#roles").innerHTML = ROLES.map(([name, desc, key], i) => {
  const ids = ACTIVITIES.filter((a) => a[3].includes(key)).map((a) => a[0]);
  return `
    <tr id="papel-${i + 1}" data-nav="${esc(name)}" class="block py-4 odd:bg-surface even:bg-panel md:table-row md:py-0">
      <th scope="row" data-label="Papel" class="${cell} font-medium text-ink">${esc(name)}</th>
      <td data-label="Descrição" class="${cell}">${esc(desc)}</td>
      <td data-label="Atividades associadas" class="${cell}">${chips(ids)}</td>
    </tr>`;
}).join("");

// 3.3 Artefatos (atividades localizadas a partir do campo "Artefatos")
const activitiesByArtifact = new Map();
ACTIVITIES.forEach(([id, , , , arts]) =>
  arts.split(", ").forEach((name) => {
    const key = name.toLowerCase();
    if (!activitiesByArtifact.has(key)) activitiesByArtifact.set(key, []);
    activitiesByArtifact.get(key).push(id);
  }));

const matched = new Set();
$("#artifacts").innerHTML = ARTIFACT_GROUPS.map(([title, items], i) => `
  <tr id="artefatos-${i + 1}" data-nav="${esc(title)}" class="block bg-primary-100 md:table-row">
    <th scope="colgroup" colspan="2" class="block px-4 py-3 text-left font-medium text-ink md:table-cell">
      <span class="flex items-center gap-3"><svg class="size-4 shrink-0 text-info"><use href="#diamond"/></svg>${esc(title)}</span>
    </th>
  </tr>
  ${items.map(([name, variants]) => {
    const ids = variants.flatMap((v) => { matched.add(v); return activitiesByArtifact.get(v) || []; });
    return `
    <tr class="block py-3 md:table-row md:py-0">
      <th scope="row" data-label="Artefato" class="${cell} font-normal">${esc(name)}</th>
      <td data-label="Atividades associadas" class="${cell}">${chips(ids)}</td>
    </tr>`;
  }).join("")}`).join("");

// Aviso para o desenvolvedor: artefato presente nas atividades e ausente da lista consolidada
[...activitiesByArtifact.keys()].filter((k) => !matched.has(k))
  .forEach((k) => console.warn(`Artefato sem grupo em ARTIFACT_GROUPS: "${k}"`));

// 3.4 Chips de atividades nas práticas ágeis
document.querySelectorAll("[data-acts]").forEach((el) => {
  el.innerHTML = chips(el.dataset.acts.split(","));
});

// 3.5 Diagrama: mostra aviso se a imagem não existir
const diagram = $("#diagrama img");
const showDiagramFallback = () => { diagram.hidden = true; $("#diagrama [data-fallback]").hidden = false; };
diagram.addEventListener("error", showDiagramFallback);
if (diagram.complete && diagram.naturalWidth === 0) showDiagramFallback();

/* ---------- 4. NAVEGAÇÃO (sidebar desktop + overlay mobile) ----------
   Gerada a partir de [data-group] (seções) e dos [data-nav] / h3[id] (itens). */
const groups = [...document.querySelectorAll("[data-group]")].map((section) => ({
  id: section.id,
  title: $("h2 span", section).textContent,
  items: [...section.querySelectorAll("[data-nav], h3[id]")].map((el) => ({
    id: el.id,
    label: el.dataset.nav || el.textContent.trim()
  }))
}));

const navHTML = (c) => groups.map((g, i) => `
  <div class="${i ? c.divider : ""}">
    <a href="#${g.id}" data-close class="${c.title}">${esc(g.title)}</a>
    ${g.items.length ? `<ul class="${c.list}">${g.items.map((item) =>
      `<li><a href="#${item.id}" data-close class="${c.item}">${esc(item.label)}</a></li>`).join("")}</ul>` : ""}
  </div>`).join("");

// Desktop: itens com marcadores de lista (.nav-list em styles.css)
$("#side-nav").innerHTML = navHTML({
  divider: "border-t border-divider pt-5",
  title: "font-medium text-ink hover:text-primary-600",
  list: "nav-list mt-2 space-y-1.5",
  item: "leading-snug text-night hover:text-primary-600"
});

// Mobile: lista centralizada, sem marcadores
$("#menu-nav").innerHTML = navHTML({
  divider: "border-t border-primary-400 pt-6",
  title: "text-lg font-medium text-white",
  list: "mt-3 space-y-2",
  item: "block py-0.5 text-base text-primary-100 hover:text-white"
});

/* ---------- 5. MENU MOBILE (overlay em tela cheia com <dialog>) ---------- */
const menu = $("#menu");
$("#menu-open").addEventListener("click", () => menu.showModal());
$("#menu-close").addEventListener("click", () => menu.close());
menu.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) menu.close(); });
window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) menu.close(); });
