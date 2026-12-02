
const extraQuestions = [];
function add(module, objective, level, text, options, explanation) {
  extraQuestions.push({id:'v3-'+extraQuestions.length,module,objective,level,text,options:options.map(String),correct:0,explanation});
}
const concepts = [
['fundamentos','1.1','Teste','Avaliar qualidade e reduzir riscos','Corrigir a causa de uma falha','Definir orçamento do projeto','Aprovar o contrato'],
['fundamentos','1.1','Depuração','Localizar e corrigir a causa de um defeito','Medir cobertura de requisitos','Executar teste de aceitação','Priorizar requisitos'],
['fundamentos','1.2','Garantia da qualidade','Melhorar processos de forma preventiva','Executar apenas testes de sistema','Corrigir todos os defeitos do produto','Medir apenas o desempenho'],
['fundamentos','1.3','Agrupamento de defeitos','Concentrar atenção nas áreas com maior incidência de defeitos','Distribuir sempre o esforço igualmente','Repetir somente os mesmos testes','Ignorar o histórico de falhas'],
['fundamentos','1.3','Testes se desgastam','Renovar casos e dados de teste para encontrar novos defeitos','Eliminar testes de regressão','Aumentar o prazo sem mudar testes','Executar apenas casos aprovados'],
['fundamentos','1.3','Teste antecipado','Examinar requisitos antes da implementação','Aguardar a entrega completa','Adiar revisões até a produção','Iniciar somente após a correção'],
['fundamentos','1.4','Análise de teste','Identificar condições de teste a partir da base de teste','Executar scripts e registrar resultados','Arquivar testware no encerramento','Instalar o ambiente de execução'],
['fundamentos','1.4','Modelagem de teste','Elaborar casos e identificar dados necessários','Comparar resultados reais e esperados','Negociar orçamento','Encerrar incidentes'],
['fundamentos','1.4','Implementação de teste','Preparar procedimentos, dados e ambiente','Identificar objetivos de negócio','Analisar causa raiz de defeitos','Emitir relatório de conclusão'],
['fundamentos','1.4','Rastreabilidade','Relacionar requisitos, casos, resultados e defeitos','Remover identificadores de requisitos','Classificar pessoas por produtividade','Executar testes sem registrar resultados'],
['ciclo','2.1','Shift left','Antecipar atividades de teste no ciclo de vida','Eliminar testes posteriores','Transferir todos os testes ao usuário','Adiar a análise de requisitos'],
['ciclo','2.1','Retrospectiva','Identificar melhorias para a próxima iteração','Substituir os testes de aceitação','Congelar todos os requisitos','Classificar defeitos por severidade'],
['ciclo','2.1','DevOps','Integrar desenvolvimento e operações com feedback frequente','Separar equipes e atrasar entregas','Eliminar todo teste manual','Dispensar controle de versão'],
['ciclo','2.2','Teste de componente','Examinar unidades isoladas','Validar interfaces entre sistemas externos','Avaliar aceitação pelo usuário','Avaliar o sistema completo'],
['ciclo','2.2','Integração de componentes','Examinar interfaces entre componentes','Validar contrato comercial','Avaliar aceitação operacional','Medir exclusivamente usabilidade'],
['ciclo','2.2','Integração de sistemas','Examinar interfaces entre sistemas distintos','Revisar uma instrução isolada','Avaliar apenas regras de uma função','Validar exclusivamente aparência'],
['ciclo','2.2','Teste de confirmação','Verificar se a correção resolveu o defeito original','Investigar efeitos colaterais em outras funcionalidades','Medir cobertura de código','Validar requisitos novos exclusivamente'],
['ciclo','2.2','Teste de regressão','Verificar consequências adversas de uma mudança','Confirmar somente o defeito corrigido','Substituir todos os testes estáticos','Executar apenas teste de instalação'],
['estatico','3.1','Teste estático','Examinar produtos de trabalho sem executar o objeto de teste','Executar casos de carga','Medir tempo de resposta em produção','Registrar resultados de execução'],
['estatico','3.2','Revisão informal','Obter feedback sem exigir um processo formal definido','Exigir métricas e papéis de inspeção','Executar testes automatizados','Realizar teste de aceitação'],
['estatico','3.2','Walkthrough','Conduzir uma revisão normalmente liderada pelo autor','Executar testes de desempenho','Exigir sempre um moderador independente do autor','Substituir análise estática por execução'],
['estatico','3.2','Inspeção','Aplicar o tipo mais formal de revisão com processo definido','Realizar uma conversa sem preparação','Executar teste de integração','Medir cobertura de ramificações'],
['estatico','3.2','Moderador','Facilitar a reunião de revisão e favorecer sua efetividade','Corrigir sozinho todos os defeitos','Executar todos os casos de teste','Autorizar sozinho a entrega'],
['tecnicas','4.2','Particionamento de equivalência','Selecionar representantes de grupos tratados de forma equivalente','Executar todas as entradas possíveis','Medir cobertura de instruções','Usar apenas valores aleatórios'],
['tecnicas','4.2','Tabela de decisão','Cobrir combinações relevantes de condições e ações','Medir exclusivamente transições entre estados','Medir cobertura de instruções','Classificar defeitos por prioridade'],
['tecnicas','4.2','Transição de estado','Examinar mudanças de estado provocadas por eventos','Selecionar apenas valores centrais','Revisar custos de ferramenta','Medir tempo de revisão'],
['tecnicas','4.4','Teste exploratório','Aprender, projetar e executar testes de forma integrada','Executar somente roteiros fixos','Eliminar objetivos da sessão','Substituir qualquer registro de teste'],
['tecnicas','4.4','Suposição de erros','Usar experiência com falhas e defeitos prováveis','Selecionar valores apenas por sorteio','Calcular exclusivamente cobertura estrutural','Ignorar histórico do produto'],
['tecnicas','4.5','ATDD','Definir testes de aceitação colaborativamente antes da implementação','Criar testes somente após a entrega','Executar exclusivamente testes unitários','Dispensar critérios de aceitação'],
['gerenciamento','5.1','Critérios de entrada','Definir condições para iniciar uma atividade de teste','Definir somente a data de lançamento','Registrar unicamente falhas encontradas','Calcular cobertura estrutural'],
['gerenciamento','5.1','Critérios de saída','Definir condições para considerar uma atividade concluída','Determinar apenas quem escreve código','Selecionar exclusivamente ferramentas','Definir dados de entrada de um caso'],
['gerenciamento','5.2','Risco de produto','Considerar a possibilidade de um problema de qualidade no produto','Considerar apenas atraso na contratação','Considerar exclusivamente falta de orçamento','Considerar apenas ausência de integrantes'],
['gerenciamento','5.2','Risco de projeto','Considerar ameaças ao planejamento e à execução do projeto','Considerar apenas falhas funcionais do produto','Medir cobertura de ramificações','Definir uma partição válida'],
['gerenciamento','5.3','Monitoramento de teste','Coletar informações sobre progresso e resultados','Alterar prioridades sem analisar dados','Corrigir código automaticamente','Substituir critérios de saída'],
['gerenciamento','5.3','Controle de teste','Tomar ações corretivas a partir do monitoramento','Apenas coletar métricas sem agir','Executar exclusivamente revisão informal','Excluir o plano de teste'],
['gerenciamento','5.4','Gerenciamento de configuração','Identificar e controlar versões dos produtos de trabalho','Classificar somente severidade de defeitos','Executar apenas teste exploratório','Definir valores limite'],
['gerenciamento','5.5','Relatório de defeito','Registrar contexto, passos e resultados para investigação','Registrar apenas opinião sobre o autor','Omitir resultado observado','Substituir o plano de teste'],
['ferramentas','6.1','Ferramenta de gerenciamento de teste','Organizar casos, execução e resultados','Corrigir automaticamente qualquer defeito','Eliminar planejamento','Substituir critérios de aceitação'],
['ferramentas','6.2','Benefício da automação','Reduzir esforço em atividades repetitivas','Garantir ausência de falhas','Eliminar manutenção de scripts','Dispensar análise humana'],
['ferramentas','6.2','Risco da automação','Subestimar custos de manutenção e confiar excessivamente nos resultados','Obter execução repetível','Aumentar consistência da execução','Reduzir tarefas manuais repetitivas']
];
for(const [m,lo,name,right,...wrong] of concepts){add(m,lo,'K2',`Qual atividade ou característica corresponde a ${name.toLowerCase()}?`,[right,...wrong],`${name}: ${right}.`);}
for(let i=0;i<50;i++){
 const a=10+i*3,b=a+10+i%7;
 add('tecnicas','4.2.2','K3',`Um campo inteiro aceita valores de ${a} a ${b}, inclusive. Quais entradas cobrem os limites pela análise de dois valores?`,[`${a-1}, ${a}, ${b}, ${b+1}`,`${a}, ${a+1}, ${b-1}, ${b}`,`${a-1}, ${a+1}, ${b-1}, ${b+1}`,`${a}, ${b}`],`Os limites adjacentes das partições são ${a-1}/${a} e ${b}/${b+1}.`);
}
for(let i=0;i<40;i++){
 const n=5+i,m=1+i%4;
 add('tecnicas','4.3.1','K3',`Um módulo possui ${n} instruções executáveis. Uma suíte executa ${n-m} instruções distintas. Qual fração expressa a cobertura de instruções?`,[`${n-m}/${n}`,`${m}/${n}`,`${n}/${n-m}`,`${m}/${n-m}`],`Cobertura = instruções executadas / total = ${n-m}/${n}.`);
}
for(let i=0;i<35;i++){
 const n=8+2*i,k=2+i%5;
 add('tecnicas','4.3.2','K3',`Um grafo de fluxo possui ${n} ramificações. Os testes exercitam ${n-k} ramificações distintas. Qual fração expressa a cobertura?`,[`${n-k}/${n}`,`${k}/${n}`,`${n}/${n-k}`,`${k}/${n-k}`],`Divide-se a quantidade exercitada pelo total de ramificações: ${n-k}/${n}.`);
}
for(let i=0;i<40;i++){
 const impact=10+i*2, prob=10+5*(i%9), risk=impact*prob/100;
 add('gerenciamento','5.2','K2',`Um risco tem impacto estimado em ${impact} unidades de perda e probabilidade de ${prob}%. Usando o produto probabilidade × impacto, qual seu nível quantitativo?`,[risk,risk+impact,impact,impact+prob],`Multiplique ${impact} por ${prob}/100, obtendo ${risk}.`);
}
for(let i=0;i<40;i++){
 const a=2+i,b=a+2,c=a+6, r=(a+4*b+c)/6;
 add('gerenciamento','5.1.4','K3',`Uma tarefa tem estimativas otimista de ${a} horas, mais provável de ${b} horas e pessimista de ${c} horas. Pela estimativa de três pontos (a+4m+b)/6, qual o resultado aproximado em horas?`,[r.toFixed(2),((a+b+c)/3).toFixed(2),(a+c).toFixed(2),(c-a).toFixed(2)],`A estimativa ponderada é (${a}+4×${b}+${c})/6 = ${r.toFixed(2)} horas.`);
}
for(let i=0;i<35;i++){
 const a=2+i%5,b=3+Math.floor(i/5), n=a*b;
 add('tecnicas','4.2.3','K3',`Uma tabela de decisão possui uma condição com ${a} resultados possíveis e outra com ${b} resultados. Todas as combinações são viáveis e não há simplificação. Quantas regras são necessárias?`,[n,a+b,n+1,n-1],`O produto cartesiano das condições contém ${a} × ${b} = ${n} regras.`);
}

for(const q of extraQuestions){if(new Set(q.options).size!==4){q.options=[q.options[0],...new Set(q.options.slice(1).filter(x=>x!==q.options[0]))];while(q.options.length<4)q.options.push('Nenhuma das demais alternativas');}}
