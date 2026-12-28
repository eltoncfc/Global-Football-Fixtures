---
name: component-review
description: Use quando o usuário solicitar a revisão técnica de um componente React Native. Analise o componente e apresente os problemas por gravidade, com sugestões de melhoria.
---

# Revisão técnica de componente React Native

Trabalhe somente em modo de leitura. Entregue o relatório na conversa, sem editar o código-fonte, gerar arquivos ou instalar dependências.

1. Consulte o `AGENTS.md` da raiz e as instruções adicionais aplicáveis ao diretório do componente.
2. Leia a implementação, os estilos, os tipos exportados e os pontos de uso relevantes. Compare o contrato público com o comportamento em que os consumidores se apoiam.
3. Confira as propriedades obrigatórias e opcionais, seus tipos, os valores padrão e a precedência quando uma propriedade pode ser definida de mais de uma forma.
4. Investigue possíveis problemas de tipagem e renderização. Siga o fluxo das propriedades até o JSX e identifique quais entradas ou estados reproduzem cada problema.
5. Avalie a reutilização de componentes compartilhados, a acessibilidade das interações e a facilidade de manutenção. Considere rótulos acessíveis, estados dos controles e duplicação de lógica quando pertinentes.
6. Verifique a conformidade com os padrões vigentes no projeto. Para componentes que estruturam telas, confira o uso de `SceneWrapper`, `SceneHeader` e das propriedades de rodapé conforme seus contratos reais.
7. Apresente os problemas em ordem de gravidade. Use **alta** para falhas que bloqueiam um fluxo essencial, **média** para prejuízos funcionais ou de acessibilidade em cenários específicos e **baixa** para impactos menores de manutenção ou conformidade. Para cada item, indique o arquivo e a linha, a condição que expõe o problema, seu impacto e a melhoria sugerida. Identifique hipóteses que exigem validação em execução. Se nenhum problema for identificado, informe o escopo revisado e as limitações da análise.
