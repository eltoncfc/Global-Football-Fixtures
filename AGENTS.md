# Diretrizes para desenvolvimento

Estas instruções se aplicam a todo o projeto.

## TypeScript e contratos

- Utilize TypeScript com tipagem estrita e preserve `strict: true` no `tsconfig.json`.
- Defina tipos explícitos nos contratos e evite `any` ou coerções que apenas ocultem erros de tipagem.
- Consulte a implementação, os tipos exportados e os valores padrão reais dos componentes antes de utilizá-los.
- Não invente propriedades de componentes. Utilize somente propriedades previstas nos contratos existentes.
- Não altere contratos públicos, incluindo propriedades, tipos exportados e assinaturas, sem aprovação do usuário.

## Convenções de nomenclatura

- Nomeie variáveis, funções, componentes, propriedades, tipos e interfaces em inglês.
- Escreva os textos destinados ao usuário em português do Brasil, incluindo títulos, rótulos de botões e mensagens de erro.

## Arquitetura e reutilização

- Preserve a arquitetura e a organização de pastas existentes:
  - `src/modules/`: telas e navegação.
  - `src/components/`: componentes compartilhados.
  - `src/services/`: integração com serviços.
  - `src/theme/`: paleta e cores semânticas.
  - `src/assets/`: recursos estáticos.
- Priorize a reutilização dos componentes compartilhados antes de criar novas implementações.
- Preserve a separação existente entre componentes em `index.tsx` e estilos em `style.ts`, quando aplicável.
- Evite reorganizações e refatorações alheias ao escopo solicitado.

## Telas, cabeçalhos e rodapés

- Utilize `SceneWrapper` para estruturar as telas, inclusive por meio de wrappers estilizados seguindo o padrão existente.
- Reutilize `SceneHeader` para cabeçalhos, diretamente ou por meio da configuração de `SceneWrapper`.
- Configure rodapés pelas propriedades de `SceneWrapper`: `footer`, `footerStyle` e `hideFooter`.
- Para exibir um rodapé, forneça seu conteúdo em `footer` e defina `hideFooter={false}`. Confirme o comportamento na implementação vigente.
- Não presuma a existência de um componente público independente de rodapé ou de um contrato `FooterProps`.
- Consulte os contratos nestes arquivos antes de implementar ou modificar telas:
  - `src/components/SceneWrapper/index.tsx`: `SceneWrapperProps` e composição da tela.
  - `src/components/SceneWrapper/SceneHeader/index.tsx`: `SceneHeaderProps` e `HeaderButtonRenderProps`.
  - `src/components/SceneWrapper/style.ts`: estrutura visual do rodapé.
  - `src/components/index.ts`: exportações compartilhadas disponíveis.
- Para outros componentes compartilhados, consulte seus respectivos arquivos de implementação e tipos.
- Considere a implementação vigente como referência para propriedades, precedência, valores padrão e condições de renderização.

## Estilização

- Preserve o padrão de `styled-components/native`.
- Reutilize as cores e os valores semânticos disponíveis em `src/theme/colors.ts`.
- Siga o uso existente de propriedades transitórias com prefixo `$` para parâmetros internos de estilização.
- Não introduza outra biblioteca ou abordagem de estilização sem autorização.

## Autorizações e comunicação

- Não instale dependências sem autorização do usuário.
- Solicite aprovação antes de alterar contratos públicos; explique a alteração proposta e seu impacto.
- Informe inconsistências encontradas durante o desenvolvimento, indicando os arquivos envolvidos e o impacto observado ou potencial.
- Não corrija silenciosamente inconsistências fora do escopo autorizado.
- Ao concluir, informe as alterações realizadas, as verificações executadas e eventuais limitações. Não declare verificações que não foram executadas.
