import { cosineSimilarity } from "./cosineSimilarity.mts";

// Cada peso fictício representa a afinidade com o atributo naquela posição.
type Embedding = readonly [header: number, layout: number, action: number, textEntry: number];

const components: ReadonlyArray<{ name: string; embedding: Embedding }> = [
  { name: "CustomInput", embedding: [0, 0.1, 0.1, 1] },
  { name: "SceneWrapper", embedding: [0.5, 1, 0.1, 0] },
  { name: "CustomButton", embedding: [0.1, 0, 1, 0] },
  { name: "SceneHeader", embedding: [1, 0.3, 0.4, 0] },
];

const query: Embedding = [1, 0.2, 0.3, 0];
const ranking = components
  .map(({ name, embedding }) => ({ name, score: cosineSimilarity(query, embedding) }))
  .sort((first, second) => second.score - first.score);

console.log("Consulta simulada: cabeçalho de tela com uma ação.");
console.log("Dimensões: cabeçalho, layout, ação e entrada de texto.");
console.log(`Vetor de consulta: [${query.join(", ")}]\n`);
console.log("Componentes por similaridade de cosseno:");
const scoreFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
for (const [index, { name, score }] of ranking.entries()) {
  console.log(`${index + 1}. ${name}  ${scoreFormat.format(score)}`);
}
