function vectorScale(vector: readonly number[]): number {
  let scale = 0;
  for (const value of vector) {
    if (!Number.isFinite(value)) {
      throw new RangeError("Todos os valores dos vetores devem ser finitos.");
    }
    scale = Math.max(scale, Math.abs(value));
  }
  if (scale === 0) {
    throw new RangeError("A similaridade é indefinida para um vetor de magnitude zero.");
  }
  return scale;
}

export function cosineSimilarity(left: readonly number[], right: readonly number[]): number {
  if (left.length === 0 || right.length === 0) {
    throw new RangeError("Os vetores devem conter pelo menos um valor.");
  }
  if (left.length !== right.length) {
    throw new RangeError("Os vetores devem ter a mesma dimensão.");
  }

  // Dividir cada vetor pelo seu maior valor absoluto preserva o ângulo
  // e evita que valores extremos estourem ou zerem o cálculo das magnitudes.
  const leftScale = vectorScale(left);
  const rightScale = vectorScale(right);
  let dotProduct = 0;
  let leftSquaredNorm = 0;
  let rightSquaredNorm = 0;
  for (let index = 0; index < left.length; index++) {
    const x = left[index] / leftScale;
    const y = right[index] / rightScale;
    dotProduct += x * y;
    leftSquaredNorm += x * x;
    rightSquaredNorm += y * y;
  }

  const similarity = dotProduct / (Math.sqrt(leftSquaredNorm) * Math.sqrt(rightSquaredNorm));
  return Math.max(-1, Math.min(1, similarity));
}
