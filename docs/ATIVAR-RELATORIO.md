# Ativar relatório público
1. No Apps Script já autorizado do formulário, crie um novo arquivo de script chamado Relatorio. Cole o conteúdo de RELATORIO.gs. Preserve Código.gs.
2. Implantar > Nova implantação > Aplicativo da Web. Executar como: Eu. Quem pode acessar: Qualquer pessoa (se permitido pela conta). Autorize se solicitado.
3. Copie a URL terminada em /exec e teste em janela anônima. Não publique a planilha de respostas e mantenha desativado o resumo nativo do Forms, que pode expor comentários.
4. No arquivo relatorio-config.js do site, cole a URL entre as aspas. Publique os arquivos do ZIP na raiz do GitHub Pages. Teste novamente em janela anônima.
5. Publique também o formulário com acesso a qualquer pessoa com o link. Teste o envio e a consulta. O relatório lê as respostas atuais a cada abertura; médias são exibidas somente com cinco respostas válidas por indicador. Não há dados simulados. Se a conta impedir acesso anônimo, o relatório público depende de outra implantação autorizada.
