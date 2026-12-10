# Plano de validação — SODECIA Corporate TV

## Estado da análise

A aplicação tem configuração Vite e React. O ficheiro `src/main.jsx` importa `src/App.jsx`, mas esse caminho não foi localizado na revisão inicial. Por esse motivo, a compilação e os fluxos da interface ainda não foram validados.

## Bloqueio prioritário

- [ ] Confirmar se `src/App.jsx` existe na branch principal ou se o ponto de entrada deve ser atualizado.
- [ ] Confirmar que os componentes e estilos importados existem.
- [ ] Executar `npm install` e `npm run build` num ambiente limpo.
- [ ] Executar `npm run lint`, caso o script esteja configurado no `package.json`.

## Testes funcionais a documentar

Depois de a aplicação arrancar, registar evidências para:
- carregamento do painel em ecrã de TV e em janela de navegador;
- apresentação e atualização dos indicadores;
- tratamento de indisponibilidade de dados;
- navegação e legibilidade das notícias;
- comportamento com dados vazios ou inválidos;
- adaptação a diferentes resoluções.

## Evidências

Guardar capturas reais em `docs/screenshots/`, sem dados pessoais, informação confidencial ou credenciais. Cada imagem deve indicar a funcionalidade demonstrada e a data da captura.

## Registo dos resultados

Não foram declarados resultados de testes nesta revisão. Preencher este documento apenas depois de executar os comandos e os cenários acima, indicando ambiente, resultado e eventuais falhas.
